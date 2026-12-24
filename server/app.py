"""Shadow Duel server: WebSocket duels against the bot, PostgreSQL for players and match logs, Redis for running duels."""
import asyncio, hashlib, hmac, json, logging, os, random, re, time, uuid
from contextlib import asynccontextmanager
from urllib.parse import parse_qsl
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from engine import Duel, DECKS, Illegal, bot_move

log = logging.getLogger('uvicorn.error')
TOKEN, DB_URL, REDIS_URL = (os.environ.get(k, '') for k in ('BOT_TOKEN', 'DATABASE_URL', 'REDIS_URL'))
TURN, AWAY = 30, 15
BOTS = ['Morwen', 'Kael', 'Sorrel', 'Ilvane', 'Draven', 'Osric']
# how long the client shows each event, seconds; the turn clock starts after the animations
DUR = dict(play=1.25, attack=.42, hit=.35, hero=.45, die=.4, syn=.9, buff=1.1, turn=.8, draw=.3, heal=.35, shield=.3, fx=.45, freeze=.25, thaw=.25)
db = rd = None
ROOMS = {}   # player id -> Room

SCHEMA = """
create table if not exists players(id text primary key, name text not null, wins int not null default 0, losses int not null default 0, created timestamptz not null default now(), seen timestamptz not null default now());
create table if not exists matches(id uuid primary key, player text not null references players(id), deck text not null, bot_deck text not null, won boolean not null, turns int not null, seconds int not null, log jsonb not null, created timestamptz not null default now());
create index if not exists matches_player on matches(player, created desc);
"""


@asynccontextmanager
async def life(app):
    global db, rd
    if DB_URL:
        import asyncpg
        db = await asyncpg.create_pool(DB_URL, min_size=1, max_size=5)
        async with db.acquire() as c: await c.execute(SCHEMA)
    if REDIS_URL:
        import redis.asyncio as R
        rd = R.from_url(REDIS_URL, decode_responses=True); await rd.ping()
    yield
    if db: await db.close()
    if rd: await rd.aclose()

app = FastAPI(lifespan=life, docs_url=None, redoc_url=None, openapi_url=None)


def telegram_user(init):
    """Checks the signature of Telegram initData; returns the user or None."""
    if not (TOKEN and init): return None
    q = dict(parse_qsl(init, keep_blank_values=True)); got = q.pop('hash', '')
    key = hmac.new(b'WebAppData', TOKEN.encode(), hashlib.sha256).digest()
    good = hmac.new(key, '\n'.join(f'{k}={q[k]}' for k in sorted(q)).encode(), hashlib.sha256).hexdigest()
    try:
        if not hmac.compare_digest(good, got) or time.time() - int(q['auth_date']) > 86400: return None
        return json.loads(q['user'])
    except (KeyError, ValueError): return None


def identify(m):
    u = telegram_user(str(m.get('init') or ''))
    if u: return f"tg:{u['id']}", (u.get('first_name') or u.get('username') or 'Player')[:16]
    g = str(m.get('guest') or '')
    if not re.fullmatch(r'[0-9a-f-]{36}', g): return None, None
    return 'web:' + hashlib.sha256(g.encode()).hexdigest()[:24], ''   # the raw guest key is never stored


async def player(pid, name):
    if not db: return dict(name=name or 'Duelist', wins=0, losses=0)
    r = await db.fetchrow("insert into players(id,name) values($1,$2) on conflict(id) do update set seen=now(), name=case when $3 then excluded.name else players.name end returning name,wins,losses", pid, name or 'Duelist', bool(name))
    return dict(r)


class Room:
    def __init__(self, pid, d, meta):
        self.pid, self.d, self.meta = pid, d, meta
        self.ws, self.task, self.lock, self.deadline, self.closed = None, None, asyncio.Lock(), 0, False

    async def send(self, m):
        if self.ws:
            try: await self.ws.send_text(json.dumps(m, separators=(',', ':')))
            except Exception: self.ws = None

    async def save(self):
        if rd: await rd.set('sd:room:' + self.pid, json.dumps(dict(s=self.d.s, meta=self.meta)), ex=1800)

    async def push(self, full=False):
        """send what happened and arm the clock for whoever moves next"""
        ev = [] if full else self.d.events(0)
        self.d.ev = []
        wait = sum(DUR.get(e['t'], .2) for e in ev)
        over = self.d.over()
        if not over:
            mine = self.d.s['active'] == 0
            if not full or self.task is None or self.task.done(): self.arm(wait, mine)
        left = max(0, round((self.deadline - time.time() - (wait * 1.4 if ev else 0)) * 1000))
        await self.send(dict(t='state', v=self.d.view(0), ev=ev, left=min(left, TURN * 1000)))
        if over: await self.finish()
        else: await self.save()

    def arm(self, wait, mine):
        if self.task and self.task is not asyncio.current_task(): self.task.cancel()
        if mine:
            self.deadline = time.time() + wait * 1.4 + TURN
            self.task = asyncio.create_task(self.clock())
        else:
            self.deadline = 0
            self.task = asyncio.create_task(self.bot(wait))

    async def clock(self):
        n = self.d.s['n']; gone = 0
        while time.time() < self.deadline + 1.5:
            await asyncio.sleep(.5)
            gone = 0 if self.ws else gone + .5
            if gone >= AWAY: break
        async with self.lock:
            if self.d.s['n'] == n and self.d.s['active'] == 0 and not self.d.over():
                self.meta['log'].append([n, 0, 'timeout']); self.meta['idle'] = self.meta.get('idle', 0) + 1
                if self.meta['idle'] >= 4 and not self.ws: self.d.surrender(0)   # left for good
                else: self.d.act(0)
                await self.push()

    async def bot(self, wait):
        await asyncio.sleep(wait + random.uniform(.9, 2.0))
        async with self.lock:
            if self.d.over() or self.d.s['active'] != 1: return
            m = await asyncio.to_thread(bot_move, self.d, 1, self.meta['skill'], random.random)
            self.meta['log'].append([self.d.s['n'], 1, m])
            self.d.act(1, *(m or (None, None))); await self.push()

    async def human(self, m):
        async with self.lock:
            if m['t'] == 'surrender': self.meta['log'].append([self.d.s['n'], 0, 'surrender']); self.d.surrender(0)
            else:
                a = (m.get('uid'), m.get('lane')) if m['t'] == 'play' else (None, None)
                if m['t'] == 'play' and a[0] is None: raise Illegal('no card')
                n = self.d.s['n']; self.d.act(0, *a); self.meta['log'].append([n, 0, a]); self.meta['idle'] = 0
            await self.push()

    async def finish(self):
        if self.closed: return
        self.closed = True; ROOMS.pop(self.pid, None)
        if self.task and self.task is not asyncio.current_task(): self.task.cancel()
        if rd: await rd.delete('sd:room:' + self.pid)
        won = self.d.s['winner'] == 0
        if db:
            try:
                async with db.acquire() as c, c.transaction():
                    await c.execute('insert into matches(id,player,deck,bot_deck,won,turns,seconds,log) values($1,$2,$3,$4,$5,$6,$7,$8)', uuid.uuid4(), self.pid, self.meta['deck'], self.meta['bot'], won,
                                    self.d.s['n'], int(time.time() - self.meta['at']), json.dumps(dict(seed=self.meta['seed'], first=self.meta['first'], acts=self.meta['log'])))
                    await c.execute(f"update players set {'wins=wins+1' if won else 'losses=losses+1'} where id=$1", self.pid)
            except Exception: log.exception('match was not saved')


async def restore(pid):
    if pid in ROOMS: return ROOMS[pid]
    raw = rd and await rd.get('sd:room:' + pid)
    if not raw: return None
    x = json.loads(raw); ROOMS[pid] = Room(pid, Duel(x['s']), x['meta'])
    return ROOMS[pid]


@app.get('/api/ping')
async def ping():
    ok = dict(db=False, redis=False)
    try: ok['db'] = bool(db and await db.fetchval('select 1'))
    except Exception: pass
    try: ok['redis'] = bool(rd and await rd.ping())
    except Exception: pass
    return dict(ok=True, rooms=len(ROOMS), **ok)


@app.websocket('/api/ws')
async def ws(sock: WebSocket):
    await sock.accept(); pid = room = None
    try:
        while True:
            raw = await sock.receive_text()
            if len(raw) > 8000: break
            try: m = json.loads(raw); t = m['t']
            except (ValueError, KeyError, TypeError): continue
            if t == 'hello':
                pid, name = identify(m)
                if not pid: await sock.send_text('{"t":"error","code":"auth"}'); break
                me = await player(pid, name); room = await restore(pid)
                await sock.send_text(json.dumps(dict(t='hello', me=me, duel=bool(room))))
                if room: room.ws = sock; await room.push(full=True)
            elif not pid: continue
            elif t == 'start':
                room = await restore(pid)
                if room: room.ws = sock; await room.push(full=True); continue
                deck = m.get('deck') if m.get('deck') in DECKS else 'night'
                bot, seed, first = random.choice(list(DECKS)), random.getrandbits(31) | 1, random.getrandbits(1)
                me = await player(pid, '')
                d = Duel.new([DECKS[deck]['list'], DECKS[bot]['list']], [me['name'], random.choice(BOTS)], seed, first)
                # newcomers meet a softer bot, it sharpens with every win
                skill = min(.85, .35 + .06 * me['wins'])
                room = ROOMS[pid] = Room(pid, d, dict(deck=deck, bot=bot, seed=seed, first=first, skill=skill, at=time.time(), log=[]))
                room.ws = sock; await room.push()
            elif t in ('play', 'pass', 'surrender') and room and not room.closed:
                try: await room.human(m)
                except Illegal as e: await room.send(dict(t='illegal', why=str(e))); await room.push(full=True)
            elif t == 'emote' and room and not room.closed and m.get('k') in range(6):
                await asyncio.sleep(1.2)
                if random.random() < .6: await room.send(dict(t='emote', k=random.randrange(6)))
            elif t == 'ping': await sock.send_text('{"t":"pong"}')
    except WebSocketDisconnect: pass
    finally:
        if room and room.ws is sock: room.ws = None
