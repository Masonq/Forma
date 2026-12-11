"""Dreadroll API: dice + card battler for Telegram Mini Apps (+browser), bot, Russian admin CRM."""
import asyncio, hashlib, hmac, json, math, os, random, secrets, sqlite3, string, threading, time, urllib.request
from urllib.parse import parse_qsl
from fastapi import FastAPI, HTTPException, Response, Cookie
from fastapi.responses import HTMLResponse, RedirectResponse
from pydantic import BaseModel
import content as C
import engine as E

BOT_TOKEN = os.environ.get('BOT_TOKEN', '')
VERSION = '1.3.5'
DB = os.environ.get('KS_DB', os.path.join(os.path.dirname(__file__), 'ks.db'))
GAME_URL = os.environ.get('GAME_URL', 'https://kosti.89-208-113-147.sslip.io/')
HERE = os.path.dirname(os.path.abspath(__file__))
app = FastAPI()
LOCK = threading.RLock()
BOT = {'username': ''}
RNG = random.SystemRandom()
BATTLES = {}          # bid -> battle dict (hot cache, persisted to db)
QUEUE = {}            # uid -> {'ts', 'bid', 'rating'} live duel queue
ROOMS = {}            # code -> {'host', 'guest', 'ts', 'bid'}
GHOST_NAMES = ['Морвен', 'Алрик', 'Сейна', 'Торвальд', 'Илана', 'Каэль', 'Ровена', 'Бранд', 'Велира', 'Ольгерд', 'Нимра', 'Эйрик', 'Лисандра', 'Гаррет']


def db():
    c = sqlite3.connect(DB, timeout=15, isolation_level=None, check_same_thread=False); c.row_factory = sqlite3.Row
    c.execute('pragma journal_mode=wal')
    c.executescript('''
      create table if not exists users(id integer primary key, name text, username text, photo text, lang text, created integer, seen integer,
        banned integer default 0, bot integer default 0, blocked integer default 0, ref_by integer, gtok text, state text,
        rating integer default 1000, lvl integer default 1, gold integer default 0, gems integer default 0, stars integer default 0, wins integer default 0, battles integer default 0);
      create index if not exists u_rating on users(rating);
      create index if not exists u_seen on users(seen);
      create table if not exists friends(a integer, b integer, ts integer, primary key(a, b));
      create table if not exists battles(id text primary key, mode text, uids text, data text, ts integer, done integer default 0);
      create table if not exists mail(id integer primary key autoincrement, uid integer, ts integer, title text, text text, att text, claimed integer default 0);
      create index if not exists mail_uid on mail(uid);
      create table if not exists daily(day text, uid integer, battles integer default 0, primary key(day, uid));
      create table if not exists payments(charge text primary key, uid integer, item text, stars integer, ts integer);
      create table if not exists promos(code text primary key, gold integer, gems integer, pack text, max_uses integer, used integer default 0, expires integer, created integer);
      create table if not exists promo_uses(code text, uid integer, ts integer, primary key(code, uid));
      create table if not exists admins(uid integer primary key);
      create table if not exists sessions(token text primary key, uid integer, exp integer);
      create table if not exists broadcasts(id integer primary key autoincrement, text text, created integer, total integer default 0, sent integer default 0,
        failed integer default 0, status text);
      create table if not exists settings(k text primary key, v text);
      create table if not exists opens(id integer primary key autoincrement, uid integer, pack text, cards text, ts integer);
    ''')
    return c


def today(ts=None): return time.strftime('%Y-%m-%d', time.gmtime(ts or time.time()))
def season(): return time.strftime('%Y-%m', time.gmtime())


def setting(c, k, default):
    r = c.execute('select v from settings where k=?', (k,)).fetchone()
    return json.loads(r['v']) if r else default


# ---------------- auth ----------------
def verify(init_data):
    if not BOT_TOKEN: raise HTTPException(503, 'no token')
    data = dict(parse_qsl(init_data, keep_blank_values=True)); h = data.pop('hash', '')
    check = '\n'.join(f'{k}={v}' for k, v in sorted(data.items()))
    secret = hmac.new(b'WebAppData', BOT_TOKEN.encode(), hashlib.sha256).digest()
    if not hmac.compare_digest(hmac.new(secret, check.encode(), hashlib.sha256).hexdigest(), h): raise HTTPException(401, 'bad initData')
    if time.time() - int(data.get('auth_date', 0)) > 7 * 86400: raise HTTPException(401, 'expired')
    u = json.loads(data.get('user', '{}'))
    if not u.get('id'): raise HTTPException(401, 'no user')
    return u


class In(BaseModel):
    init: str = ''
    g: str = ''


def who(c, b: In):
    now = int(time.time())
    if b.init:
        u = verify(b.init)
        name = (' '.join(x for x in [u.get('first_name'), u.get('last_name')] if x) or u.get('username') or 'Player')[:40]
        c.execute('insert into users(id,name,username,photo,lang,created,seen) values(?,?,?,?,?,?,?) on conflict(id) do update set name=excluded.name, '
                  'username=excluded.username, photo=excluded.photo, lang=excluded.lang, seen=excluded.seen',
                  (u['id'], name, u.get('username'), u.get('photo_url'), u.get('language_code'), now, now))
        uid = u['id']
    elif b.g:
        r = c.execute('select id from users where gtok=?', (b.g,)).fetchone()
        if not r: raise HTTPException(401, 'guest')
        uid = r['id']; c.execute('update users set seen=? where id=?', (now, uid))
    else: raise HTTPException(401, 'auth')
    if c.execute('select banned from users where id=?', (uid,)).fetchone()['banned']: raise HTTPException(403, 'banned')
    return uid


@app.post('/api/guest')
def guest():
    c = db(); tok = secrets.token_urlsafe(24); now = int(time.time()); uid = -RNG.randint(10 ** 9, 10 ** 10)
    c.execute('insert into users(id,name,created,seen,gtok) values(?,?,?,?,?)', (uid, 'Гость', now, now, tok))
    return {'g': tok}


# ---------------- player state ----------------
def new_state():
    return {'gold': 300, 'gems': 30, 'energy': C.ENERGY_MAX, 'et': int(time.time()), 'xp': 0, 'lvl': 1,
            'cards': {c: {'n': 1, 'lv': 1} for c in C.STARTER}, 'deck': list(C.STARTER), 'rating': 1000, 'wins': 0, 'losses': 0, 'streak': 0,
            'pass': {'s': season(), 'xp': 0, 'prem': 0, 'f': [], 'p': []}, 'daily': {'day': '', 'n': 0},
            'shop': {'day': '', 'offers': [], 'bought': []}, 'boss': {'day': '', 'hp': 0, 'tries': 0, 'mob': ''}, 'maze': None,
            'ava': 'k9', 'tut': 0, 'ul': '', 'new': []}


def regen(s):
    now = int(time.time())
    if s['energy'] >= C.ENERGY_MAX: s['et'] = now
    else:
        n = (now - s['et']) // C.ENERGY_SEC
        if n > 0: s['energy'] = min(C.ENERGY_MAX, s['energy'] + n); s['et'] += n * C.ENERGY_SEC
        if s['energy'] >= C.ENERGY_MAX: s['et'] = now
    if s['pass'].get('s') != season(): s['pass'] = {'s': season(), 'xp': 0, 'prem': 0, 'f': [], 'p': []}
    return s


def load(c, uid):
    r = c.execute('select state from users where id=?', (uid,)).fetchone()
    fresh = not (r and r['state'])
    s = json.loads(r['state']) if not fresh else new_state()
    for k, v in new_state().items(): s.setdefault(k, v)
    if fresh:
        c.execute('insert into mail(uid,ts,title,text,att) values(?,?,?,?,?)', (uid, int(time.time()), 'Добро пожаловать!|Welcome!',
                  'Подарок для начала пути: Small Pack и золото.|A gift to start your journey: a small pack and gold.', json.dumps({'gold': 300, 'pack': 'small'})))
        save(c, uid, s)
    return regen(s)


def save(c, uid, s):
    s['lvl'] = level(s['xp'])
    c.execute('update users set state=?, rating=?, lvl=?, gold=?, gems=?, wins=? where id=?',
              (json.dumps(s, separators=(',', ':')), s['rating'], s['lvl'], s['gold'], s['gems'], s['wins'], uid))


def level(xp): return min(60, 1 + int(math.sqrt(xp / 60)))
def lvl_xp(l): return 60 * (l - 1) ** 2


def tier_of(s): return min(10, (s['lvl'] - 1) // 2)


def uinfo(c, uid):
    r = c.execute('select id,name,username,photo from users where id=?', (uid,)).fetchone()
    return dict(r) if r else {'id': uid, 'name': '?'}


def pub(c, uid, s):
    p = s['pass']; ab = active_battle(c, uid)
    mail = c.execute('select count(*) from mail where uid=? and claimed=0', (uid,)).fetchone()[0]
    vip = min(10, c.execute('select count(*) from payments where uid=?', (uid,)).fetchone()[0])
    return {'uid': uid, 'name': uinfo(c, uid)['name'], 'gold': s['gold'], 'gems': s['gems'], 'energy': s['energy'], 'emax': C.ENERGY_MAX,
            'enext': (C.ENERGY_SEC - (int(time.time()) - s['et'])) if s['energy'] < C.ENERGY_MAX else 0,
            'xp': s['xp'], 'lvl': s['lvl'], 'xp0': lvl_xp(s['lvl']), 'xp1': lvl_xp(s['lvl'] + 1), 'cards': s['cards'], 'deck': s['deck'],
            'rating': s['rating'], 'rank': C.rank(s['rating']), 'wins': s['wins'], 'losses': s['losses'], 'streak': s.get('streak', 0), 'ava': s['ava'], 'tut': s['tut'], 'ul': s['ul'],
            'pass': {'xp': p['xp'], 'prem': p['prem'], 'f': p['f'], 'p': p['p'], 'lv': min(C.PASS_LV, p['xp'] // C.PASS_XP), 's': p['s']},
            'daily': {'can': s['daily']['day'] != today(), 'n': s['daily']['n']}, 'shop': shop(s), 'boss': boss_info(s), 'maze': s['maze'],
            'mail': mail, 'active': ab, 'bot': BOT['username'], 'v': VERSION, 'tier': tier_of(s), 'vip': vip}


def active_battle(c, uid):
    for bid, b in list(BATTLES.items()):
        if not b['over'] and any(f.get('uid') == uid and f['kind'] == 'human' for f in b['f']): return bid
    r = c.execute("select id from battles where done=0 and uids like ? order by ts desc limit 1", (f'%,{uid},%',)).fetchone()
    if r:
        b = get_battle(c, r['id'])
        if b and not b['over'] and time.time() - b['ts'] < 3 * 3600: return r['id']
    return None


# ---------------- shop / boss helpers ----------------
def shop(s):
    if s['shop']['day'] != today():
        rnd = random.Random(f"{today()}:{s.get('rating')}:{len(s['cards'])}")
        pool = [c for c in C.ORDER if C.CARDS[c][2] in 'CR']; picks = rnd.sample(pool, 3)
        epic = rnd.choice([c for c in C.ORDER if C.CARDS[c][2] == 'E'])
        s['shop'] = {'day': today(), 'offers': [{'k': 'c0', 'card': picks[0], 'n': 2, 'cur': 'gold', 'price': 150 if C.CARDS[picks[0]][2] == 'C' else 400},
                                                {'k': 'c1', 'card': picks[1], 'n': 2, 'cur': 'gold', 'price': 150 if C.CARDS[picks[1]][2] == 'C' else 400},
                                                {'k': 'c2', 'card': picks[2], 'n': 1, 'cur': 'gold', 'price': 100 if C.CARDS[picks[2]][2] == 'C' else 250},
                                                {'k': 'c3', 'card': epic, 'n': 1, 'cur': 'gems', 'price': 60},
                                                {'k': 'en', 'energy': 60, 'cur': 'gems', 'price': 40},
                                                {'k': 'free', 'gold': 100, 'cur': 'free', 'price': 0}], 'bought': []}
    return s['shop']


def boss_info(s):
    b = s['boss']
    if b['day'] != today():
        idx = int(time.time() // 86400) % 2
        mob = C.BOSSES[idx]; mx = int(C.ENEMIES[mob][2] * (1 + 0.15 * tier_of(s)))
        s['boss'] = b = {'day': today(), 'hp': mx, 'mx': mx, 'tries': 0, 'mob': mob, 'dead': 0}
    return {'mob': b['mob'], 'hp': b['hp'], 'mx': b.get('mx', b['hp']), 'tries': b['tries'], 'max': 3, 'dead': b.get('dead', 0)}


# ---------------- packs / rewards ----------------
def roll_rarity(odds, floor=None):
    order = ['C', 'R', 'E', 'L']
    if floor:
        odds = {k: v for k, v in odds.items() if order.index(k) >= order.index(floor)}
    tot = sum(odds.values()); x = RNG.uniform(0, tot)
    for k in order:
        if k in odds:
            x -= odds[k]
            if x <= 0: return k
    return floor or 'C'


def open_pack(c, uid, s, pack):
    p = C.PACKS[pack]; odds = setting(c, 'odds', C.ODDS); got = []
    for k in range(p['n']):
        r = roll_rarity(odds, p['g'] if (p['g'] and k == p['n'] - 1) else None)
        got.append(RNG.choice([x for x in C.ORDER if C.CARDS[x][2] == r]))
    for cid in got: add_card(s, cid)
    c.execute('insert into opens(uid,pack,cards,ts) values(?,?,?,?)', (uid, pack, ','.join(got), int(time.time())))
    return got


def add_card(s, cid, n=1):
    if cid not in s['cards']: s['cards'][cid] = {'n': 0, 'lv': 1}; s['new'] = (s.get('new') or []) + [cid]
    s['cards'][cid]['n'] += n


def give(c, uid, s, rw):
    """rw: dict of gold/gems/energy/xp/pack/card -> returns list of opened cards"""
    got = []
    s['gold'] += rw.get('gold', 0); s['gems'] += rw.get('gems', 0)
    if rw.get('energy'): s['energy'] = min(C.ENERGY_MAX * 2, s['energy'] + rw['energy'])
    if rw.get('xp'): s['xp'] += rw['xp']; s['pass']['xp'] = min(C.PASS_LV * C.PASS_XP, s['pass']['xp'] + rw['xp'])
    if rw.get('pack'): got += open_pack(c, uid, s, rw['pack'])
    if rw.get('card'): add_card(s, rw['card'], rw.get('n', 1)); got.append(rw['card'])
    return got


# ---------------- simple endpoints ----------------
@app.get('/api/content')
def content():
    return {'cards': {k: C.card_pub(k) for k in C.ORDER}, 'enemies': {k: {'ru': v[0], 'en': v[1], 'hp': v[2], 'boss': v[4]} for k, v in C.ENEMIES.items()},
            'packs': C.PACKS, 'stars': C.STARS, 'ranks': C.RANKS, 'modes': C.MODES, 'deck': C.DECK, 'up_copies': C.UP_COPIES, 'up_gold': C.UP_GOLD,
            'pass': {'lv': C.PASS_LV, 'xp': C.PASS_XP, 'f': [C.pass_reward(l, 0) for l in range(1, C.PASS_LV + 1)], 'p': [C.pass_reward(l, 1) for l in range(1, C.PASS_LV + 1)]},
            'daily': C.DAILY, 'odds': setting(db(), 'odds', C.ODDS), 'v': VERSION}


class StateIn(In):
    ref: str = ''
    room: str = ''


@app.post('/api/state')
def state(b: StateIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid)
        if b.ref and b.ref.lstrip('-').isdigit() and int(b.ref) != uid: apply_ref(c, uid, int(b.ref))
        save(c, uid, s); return pub(c, uid, s)


def apply_ref(c, uid, ref):
    r = c.execute('select ref_by, created from users where id=?', (uid,)).fetchone()
    if r['ref_by'] or time.time() - r['created'] > 3600 or not c.execute('select 1 from users where id=?', (ref,)).fetchone(): return
    c.execute('update users set ref_by=? where id=?', (ref, uid))
    for a, z in ((uid, ref), (ref, uid)): c.execute('insert or ignore into friends values(?,?,?)', (a, z, int(time.time())))
    for x in (uid, ref):
        c.execute('insert into mail(uid,ts,title,text,att) values(?,?,?,?,?)', (x, int(time.time()), 'Подарок за друга|Friend bonus',
                  'Вы теперь друзья — держите Small Pack.|You are friends now — here is a pack.', json.dumps({'gems': 30, 'pack': 'small'})))


class DeckIn(In):
    deck: list = []


@app.post('/api/deck')
def set_deck(b: DeckIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid)
        d = [x for x in dict.fromkeys(b.deck) if x in s['cards']]
        if len(d) != C.DECK: raise HTTPException(400, 'deck size')
        s['deck'] = d; save(c, uid, s); return pub(c, uid, s)


class CardIn(In):
    c: str = ''


@app.post('/api/upgrade')
def upgrade(b: CardIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); cd = s['cards'].get(b.c)
        if not cd or cd['lv'] >= C.MAXLV: raise HTTPException(400, 'card')
        need, gold = C.UP_COPIES[cd['lv']], C.UP_GOLD[cd['lv']]
        if cd['n'] - 1 < need or s['gold'] < gold: raise HTTPException(400, 'not enough')
        cd['n'] -= need; cd['lv'] += 1; s['gold'] -= gold; s['xp'] += 10 * cd['lv']
        save(c, uid, s); return pub(c, uid, s)


@app.post('/api/ava')
def set_ava(b: CardIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid)
        if b.c in s['cards']: s['ava'] = b.c
        save(c, uid, s); return pub(c, uid, s)


@app.post('/api/seen')
def seen_new(b: In):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); s['new'] = []; save(c, uid, s); return {'ok': 1}


class PackIn(In):
    p: str = ''


@app.post('/api/pack')
def buy_pack(b: PackIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); p = C.PACKS.get(b.p)
        if not p: raise HTTPException(400, 'pack')
        if s[p['cur']] < p['price']: raise HTTPException(400, 'money')
        s[p['cur']] -= p['price']; got = open_pack(c, uid, s, b.p)
        save(c, uid, s); return {'got': got, 'st': pub(c, uid, s)}


@app.post('/api/daily')
def daily(b: In):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); d = s['daily']
        if d['day'] == today(): raise HTTPException(400, 'done')
        yest = today(time.time() - 86400); n = (d['n'] % 7) if d['day'] == yest else 0
        rw = C.DAILY[n]; got = give(c, uid, s, rw); s['daily'] = {'day': today(), 'n': n + 1}
        save(c, uid, s); return {'rw': rw, 'got': got, 'st': pub(c, uid, s)}


class ClaimIn(In):
    lv: int = 0
    prem: int = 0


@app.post('/api/pass/claim')
def pass_claim(b: ClaimIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); p = s['pass']; key = 'p' if b.prem else 'f'
        if not 1 <= b.lv <= min(C.PASS_LV, p['xp'] // C.PASS_XP) or b.lv in p[key] or (b.prem and not p['prem']): raise HTTPException(400, 'claim')
        rw = C.pass_reward(b.lv, b.prem); got = give(c, uid, s, rw); p[key].append(b.lv)
        save(c, uid, s); return {'rw': rw, 'got': got, 'st': pub(c, uid, s)}


class ShopIn(In):
    k: str = ''


@app.post('/api/shop')
def shop_buy(b: ShopIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); sh = shop(s)
        o = next((x for x in sh['offers'] if x['k'] == b.k), None)
        if not o or b.k in sh['bought']: raise HTTPException(400, 'offer')
        if o['cur'] != 'free':
            if s[o['cur']] < o['price']: raise HTTPException(400, 'money')
            s[o['cur']] -= o['price']
        got = give(c, uid, s, {'card': o['card'], 'n': o['n']} if o.get('card') else {'energy': o.get('energy', 0), 'gold': o.get('gold', 0)})
        sh['bought'].append(b.k); save(c, uid, s); return {'got': got, 'st': pub(c, uid, s)}


@app.post('/api/mail')
def mail(b: In):
    c = db(); uid = who(c, b)
    return {'rows': [dict(r) | {'att': json.loads(r['att'] or '{}')} for r in c.execute('select id,ts,title,text,att,claimed from mail where uid=? order by id desc limit 40', (uid,))]}


class IdIn(In):
    id: int = 0


@app.post('/api/mail/claim')
def mail_claim(b: IdIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid)
        r = c.execute('select att, claimed from mail where id=? and uid=?', (b.id, uid)).fetchone()
        if not r or r['claimed']: raise HTTPException(400, 'mail')
        rw = json.loads(r['att'] or '{}'); got = give(c, uid, s, rw)
        c.execute('update mail set claimed=1 where id=?', (b.id,)); save(c, uid, s)
        return {'rw': rw, 'got': got, 'st': pub(c, uid, s)}


class TopIn(In):
    scope: str = 'all'


@app.post('/api/top')
def top(b: TopIn):
    c = db(); uid = who(c, b)
    if b.scope == 'friends':
        rows = c.execute('select id,name,photo,rating,lvl,wins,state from users where id=? or id in (select b from friends where a=?) order by rating desc limit 100', (uid, uid))
    else:
        rows = c.execute('select id,name,photo,rating,lvl,wins,state from users where state is not null and banned=0 order by rating desc limit 100')
    out = []
    for r in rows:
        ava = 'k9'
        try: ava = json.loads(r['state']).get('ava', 'k9')
        except Exception: pass
        out.append({'id': r['id'], 'name': r['name'], 'rating': r['rating'], 'lvl': r['lvl'], 'wins': r['wins'], 'ava': ava, 'rank': C.rank(r['rating'])})
    me = c.execute('select rating from users where id=?', (uid,)).fetchone()['rating']
    pos = c.execute('select count(*) from users where rating>? and state is not null and banned=0', (me,)).fetchone()[0] + 1
    return {'rows': out, 'pos': pos}


@app.post('/api/friends')
def friends(b: In):
    c = db(); uid = who(c, b)
    rows = c.execute('select u.id,u.name,u.rating,u.lvl,u.seen,u.state from friends f join users u on u.id=f.b where f.a=? order by u.seen desc', (uid,))
    out = []
    for r in rows:
        ava = 'k9'
        try: ava = json.loads(r['state'] or '{}').get('ava', 'k9')
        except Exception: pass
        out.append({'id': r['id'], 'name': r['name'], 'rating': r['rating'], 'lvl': r['lvl'], 'on': time.time() - (r['seen'] or 0) < 120, 'ava': ava})
    return {'rows': out, 'link': f"https://t.me/{BOT['username']}?start=ref_{uid}" if BOT['username'] else ''}


class LangIn(In):
    l: str = ''


@app.post('/api/lang')
def set_lang(b: LangIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); s['ul'] = b.l if b.l in ('ru', 'en') else ''; save(c, uid, s); return {'ok': 1}


class TutIn(In):
    t: int = 0


@app.post('/api/tut')
def tut(b: TutIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); s['tut'] = max(s['tut'], b.t); save(c, uid, s); return {'ok': 1}


class PromoIn(In):
    code: str = ''


@app.post('/api/promo')
def promo(b: PromoIn):
    with LOCK:
        c = db(); uid = who(c, b); code = b.code.strip().upper(); now = int(time.time())
        p = c.execute('select * from promos where code=?', (code,)).fetchone()
        if not p or (p['expires'] and p['expires'] < now) or (p['max_uses'] and p['used'] >= p['max_uses']): raise HTTPException(400, 'bad')
        if c.execute('select 1 from promo_uses where code=? and uid=?', (code, uid)).fetchone(): raise HTTPException(400, 'used')
        s = load(c, uid); rw = {k: p[k] for k in ('gold', 'gems', 'pack') if p[k]}; got = give(c, uid, s, rw)
        c.execute('insert into promo_uses values(?,?,?)', (code, uid, now)); c.execute('update promos set used=used+1 where code=?', (code,))
        save(c, uid, s); return {'rw': rw, 'got': got, 'st': pub(c, uid, s)}


class BuyIn(In):
    item: str = ''


@app.post('/api/buy')
def buy(b: BuyIn):
    c = db(); uid = who(c, b); it = C.STARS.get(b.item)
    if not it: raise HTTPException(400, 'item')
    if uid < 0: raise HTTPException(400, 'guest')
    lg = lang_of(c.execute('select lang from users where id=?', (uid,)).fetchone()['lang'])
    if b.item == 'pass': title, desc = ('Премиум-пропуск', 'Премиум-награды пропуска на весь сезон') if lg == 'ru' else ('Premium Pass', 'Premium pass rewards for the season')
    else: title, desc = (f"{it['gems']} кристаллов", 'Кристаллы для наборов карт') if lg == 'ru' else (f"{it['gems']} gems", 'Gems for card packs')
    r = tg('createInvoiceLink', title=title, description=desc, payload=f'ks:{b.item}:{uid}:{secrets.token_hex(4)}', currency='XTR',
           prices=[{'label': title, 'amount': it['stars']}])
    return {'url': r.get('result')}


def grant_item(c, uid, item, stars, charge):
    if c.execute('select 1 from payments where charge=?', (charge,)).fetchone(): return False
    it = C.STARS.get(item)
    if not it: return False
    with LOCK:
        s = load(c, uid)
        if it.get('gems'): s['gems'] += it['gems']
        if it.get('pass'): s['pass']['prem'] = 1
        save(c, uid, s)
    c.execute('insert into payments values(?,?,?,?,?)', (charge, uid, item, stars, int(time.time())))
    c.execute('update users set stars=stars+? where id=?', (stars, uid))
    return True


@app.get('/api/ping')
def ping():
    c = db()
    return {'ok': True, 'v': VERSION, 'token': bool(BOT_TOKEN), 'bot': BOT['username'], 'admins': c.execute('select count(*) from admins').fetchone()[0],
            'users': c.execute('select count(*) from users').fetchone()[0], 'battles': len(BATTLES)}


# ======================= battles =======================
def get_battle(c, bid):
    b = BATTLES.get(bid)
    if b is None:
        r = c.execute('select data from battles where id=?', (bid,)).fetchone()
        if not r: return None
        b = json.loads(r['data']); BATTLES[bid] = b
    return b


def put_battle(c, b):
    uids = ',' + ','.join(str(f['uid']) for f in b['f'] if f['kind'] == 'human') + ','
    c.execute('insert into battles(id,mode,uids,data,ts,done) values(?,?,?,?,?,?) on conflict(id) do update set data=excluded.data, done=excluded.done',
              (b['id'], b['mode'], uids, json.dumps(b, separators=(',', ':')), b['ts'], 1 if b['over'] else 0))
    if b['over']:
        finish(c, b)
        # drop finished battles from memory after a while
        for k, x in list(BATTLES.items()):
            if x['over'] and time.time() - x['ts'] > 1800: BATTLES.pop(k, None)


def player_fighter(c, i, team, uid, s, kind='human'):
    info = uinfo(c, uid)
    return E.fighter_player(i, team, uid, info['name'], s['ava'], {'deck': s['deck'], 'lv': {k: v['lv'] for k, v in s['cards'].items()}}, kind=kind, lvl=s['lvl'])


def ghost_from(c, i, team, s_ref, exclude):
    """Snapshot of a real player with similar rating; fallback: generated ghost."""
    r = c.execute('select id, state from users where state is not null and banned=0 and id not in (%s) and rating between ? and ? order by random() limit 1'
                  % ','.join('?' * len(exclude)), (*exclude, s_ref['rating'] - 200, s_ref['rating'] + 200)).fetchone()
    if r:
        s = json.loads(r['state']); f = player_fighter(c, i, team, r['id'], s, kind='ghost'); return f
    pool = [x for x in C.ORDER if C.CARDS[x][2] in ('CR' if s_ref['lvl'] < 6 else 'CRE')]
    deck = RNG.sample(pool, C.DECK); lv = max(1, min(C.MAXLV, 1 + s_ref['lvl'] // 6))
    return E.fighter_player(i, team, 0, RNG.choice(GHOST_NAMES), RNG.choice(deck), {'deck': deck, 'lv': {x: lv for x in deck}}, kind='ghost', lvl=s_ref['lvl'])


def spend_energy(s, mode):
    need = C.MODES[mode]['energy']
    if s['energy'] < need: raise HTTPException(400, 'energy')
    if s['energy'] >= C.ENERGY_MAX: s['et'] = int(time.time())
    s['energy'] -= need


def bid_new(): return secrets.token_urlsafe(9)


class StartIn(In):
    mode: str = 'quick'


@app.post('/api/battle/start')
def battle_start(b: StartIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid)
        ab = active_battle(c, uid)
        if ab: return {'bid': ab, 'b': E.view(get_battle(c, ab), uid)}
        mode = b.mode
        if mode not in ('quick', 'boss', 'duel', 'maze'): raise HTTPException(400, 'mode')
        if mode == 'maze':
            if not s['maze']: raise HTTPException(400, 'no maze')
            bt = maze_battle(c, uid, s)
        else:
            if mode == 'boss':
                bi = boss_info(s)
                if bi['dead'] or bi['tries'] >= 3: raise HTTPException(400, 'boss')
            spend_energy(s, mode)
            me = player_fighter(c, 0, 0, uid, s)
            if mode == 'quick':
                t = tier_of(s); mob = RNG.choice(C.REGULAR[:3] if s['lvl'] < 3 else C.REGULAR)
                bt = E.new_battle(bid_new(), 'quick', [me, E.fighter_mob(1, 1, mob, tier=t)], {'tier': t})
            elif mode == 'boss':
                bo = s['boss']; s['boss']['tries'] += 1
                mob = E.fighter_mob(1, 1, bo['mob'], tier=0, hp=bo['hp']); mob['mx'] = bo['mx']
                bt = E.new_battle(bid_new(), 'boss', [me, mob], {'hp0': bo['hp']})
            else:
                bt = E.new_battle(bid_new(), 'duel', [me, ghost_from(c, 1, 1, s, [uid])], {'ghost': 1})
        BATTLES[bt['id']] = bt; save(c, uid, s); put_battle(c, bt)
        return {'bid': bt['id'], 'b': E.view(bt, uid)}


class ActIn(In):
    bid: str = ''
    op: str = ''
    keep: list = []
    slots: dict = {}
    k: int = -1
    tgt: int = -1


@app.post('/api/battle/act')
def battle_act(b: ActIn):
    with LOCK:
        c = db(); uid = who(c, b); bt = get_battle(c, b.bid)
        if not bt: raise HTTPException(404)
        E.timeout(bt)
        f = next((x for x in bt['f'] if x['kind'] == 'human' and x.get('uid') == uid), None)
        if not f: raise HTTPException(403)
        if b.op == 'surrender':
            if not bt['over']:
                f['hp'] = 0; E.emit(bt, t='die', d=f['i']); E.check_over(bt)
                if not bt['over'] and E.cur(bt) is f: E.end_turn(bt, f)
                bt['seq'] += 1
        else:
            try: E.act(bt, f, b.op, {'keep': b.keep, 'slots': b.slots, 'k': b.k, 'tgt': b.tgt if b.tgt >= 0 else None})
            except E.Bad as e: raise HTTPException(400, str(e))
        put_battle(c, bt)
        v = E.view(bt, uid); v['rw'] = (bt['meta'].get('rw') or {}).get(str(uid)); return v


class GetIn(In):
    bid: str = ''
    seq: int = -1


@app.post('/api/battle/get')
async def battle_get(b: GetIn):
    c = db()
    with LOCK: uid = who(c, b)
    t0 = time.time()
    while True:
        with LOCK:
            bt = get_battle(c, b.bid)
            if not bt: raise HTTPException(404)
            if E.timeout(bt): put_battle(c, bt)
            if bt['seq'] != b.seq or bt['over'] or time.time() - t0 > 20:
                v = E.view(bt, uid); v['rw'] = (bt['meta'].get('rw') or {}).get(str(uid)); return v
        await asyncio.sleep(0.35)


def elo(ra, rb, win, k=32):
    exp = 1 / (1 + 10 ** ((rb - ra) / 400)); return round(k * ((1 if win else 0) - exp))


def finish(c, b):
    """Pays out rewards once, for each human."""
    if b['meta'].get('paid'): return
    b['meta']['paid'] = 1; b['meta']['rw'] = rws = {}
    win_team = b['over']['win']
    humans = [f for f in b['f'] if f['kind'] == 'human' and f.get('uid')]
    foes_rating = {}
    for f in b['f']:
        if f['kind'] in ('human', 'ghost') and f.get('uid'):
            r = c.execute('select rating from users where id=?', (f['uid'],)).fetchone(); foes_rating[f['i']] = r['rating'] if r else 1000
    for f in humans:
        uid = f['uid']; s = load(c, uid); win = f['team'] == win_team; rw = {}; mode = b['mode']; t = b['meta'].get('tier', tier_of(s))
        if mode == 'quick': rw = {'gold': 50 + 12 * t, 'xp': 30} if win else {'gold': 12, 'xp': 10}
        elif mode in ('duel', 'team'):
            opp = [x for x in b['f'] if x['team'] != f['team']]
            orat = sum(foes_rating.get(x['i'], 1000) for x in opp) / max(1, len(opp))
            d = elo(s['rating'], orat, win, 32 if mode == 'duel' else 20)
            d = max(d, 8) if win else min(d, -5)
            s['rating'] = max(0, s['rating'] + d); rw = {'gold': 120, 'xp': 50, 'rating': d} if win else {'gold': 20, 'xp': 15, 'rating': d}
        elif mode == 'boss':
            mob = next(x for x in b['f'] if x['kind'] == 'mob'); dealt = b['meta']['hp0'] - max(0, mob['hp'])
            s['boss']['hp'] = max(0, mob['hp'])
            rw = {'gold': dealt * 2, 'xp': 20 + dealt // 10, 'dmg': dealt}
            if mob['hp'] <= 0: s['boss']['dead'] = 1; rw.update(gold=rw['gold'] + 1600, gems=60, pack='epic', xp=rw['xp'] + 120)
        elif mode == 'maze':
            m = s['maze']
            if m:
                if win:
                    m['hp'] = f['hp']; m['step'] += 1; rw = {'gold': 60 + 20 * m['step'], 'xp': 25}
                    if m['step'] >= C.MAZE_FIGHTS: rw.update(pack='big', gems=40, xp=150); s['maze'] = None
                    else: m['pick'] = maze_picks()
                else:
                    rw = {'gold': 20 * m['step'], 'xp': 10}; s['maze'] = None
        if win: s['wins'] += 1; s['streak'] = s.get('streak', 0) + 1
        else: s['losses'] += 1; s['streak'] = 0
        got = give(c, uid, s, rw)
        if got: rw['got'] = got
        rw['win'] = win; rws[str(uid)] = rw
        c.execute('insert into daily(day,uid,battles) values(?,?,1) on conflict(day,uid) do update set battles=battles+1', (today(), uid))
        c.execute('update users set battles=battles+1 where id=?', (uid,))
        save(c, uid, s)
    c.execute('update battles set data=? where id=?', (json.dumps(b, separators=(',', ':')), b['id']))


# ---------------- maze (roguelite event) ----------------
def maze_picks():
    opts = [{'k': 'heal', 'n': 15}, {'k': 'max', 'n': 6}, {'k': 'gold', 'n': 150}, {'k': 'arm', 'n': 6}, {'k': 'dice', 'n': 1}]
    return RNG.sample(opts, 3)


@app.post('/api/maze/start')
def maze_start(b: In):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid)
        if not s['maze']:
            spend_energy(s, 'maze'); s['maze'] = {'step': 0, 'hp': 40, 'mx': 40, 'buf': {}, 'pick': None, 'seed': RNG.randint(1, 10 ** 6)}
        save(c, uid, s); return pub(c, uid, s)


class PickIn(In):
    k: str = ''


@app.post('/api/maze/pick')
def maze_pick(b: PickIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); m = s['maze']
        if not m or not m.get('pick'): raise HTTPException(400, 'pick')
        o = next((x for x in m['pick'] if x['k'] == b.k), None)
        if not o: raise HTTPException(400, 'pick')
        if o['k'] == 'heal': m['hp'] = min(m['mx'], m['hp'] + o['n'])
        elif o['k'] == 'max': m['mx'] += o['n']; m['hp'] += o['n']
        elif o['k'] == 'gold': s['gold'] += o['n']
        else: m['buf'][o['k']] = m['buf'].get(o['k'], 0) + o['n']
        m['pick'] = None; save(c, uid, s); return pub(c, uid, s)


@app.post('/api/maze/quit')
def maze_quit(b: In):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); s['maze'] = None; save(c, uid, s); return pub(c, uid, s)


def maze_battle(c, uid, s):
    m = s['maze']
    if m.get('pick'): raise HTTPException(400, 'pick first')
    rnd = random.Random(m['seed'] + m['step']); t = tier_of(s) + m['step'] // 2
    me = player_fighter(c, 0, 0, uid, s); me['hp'] = m['hp']; me['mx'] = m['mx']
    if m['buf'].get('dice'): me['st']['dice'] = m['buf']['dice']
    last = m['step'] == C.MAZE_FIGHTS - 1
    if last: foes = [E.fighter_mob(1, 1, rnd.choice(['m4', 'm5']), tier=t, hpmul=1.6)]
    elif m['step'] in (2, 4): foes = [E.fighter_mob(1, 1, rnd.choice(C.REGULAR[:3]), tier=max(0, t - 2)), E.fighter_mob(2, 1, rnd.choice(C.REGULAR[:3]), tier=max(0, t - 2))]
    else: foes = [E.fighter_mob(1, 1, rnd.choice(C.REGULAR), tier=t)]
    bt = E.new_battle(bid_new(), 'maze', [me] + foes, {'step': m['step'], 'tier': t})
    if m['buf'].get('arm'): E.armor(bt, me, m['buf']['arm'] * 2)
    return bt


# ---------------- live duel matchmaking ----------------
@app.post('/api/mm/join')
def mm_join(b: In):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); now = time.time()
        ab = active_battle(c, uid)
        if ab: return {'bid': ab}
        for k, q in list(QUEUE.items()):
            if now - q['seen'] > 6 and not q.get('bid'): QUEUE.pop(k, None)
        other = next((k for k, q in QUEUE.items() if k != uid and not q.get('bid') and abs(q['rating'] - s['rating']) < 400 + 20 * (now - q['ts'])), None)
        if other:
            so = load(c, other)
            if so['energy'] < C.MODES['duel']['energy']: QUEUE.pop(other, None); other = None
        if other:
            spend_energy(s, 'duel'); spend_energy(so, 'duel'); save(c, other, so)
            fs = [player_fighter(c, 0, 0, other, so), player_fighter(c, 1, 1, uid, s)]
            bt = E.new_battle(bid_new(), 'duel', fs, {'live': 1}); BATTLES[bt['id']] = bt; put_battle(c, bt)
            QUEUE[other]['bid'] = bt['id']; QUEUE.pop(uid, None); save(c, uid, s)
            return {'bid': bt['id']}
        if s['energy'] < C.MODES['duel']['energy']: raise HTTPException(400, 'energy')
        QUEUE[uid] = {'ts': now, 'seen': now, 'rating': s['rating']}
        return {'wait': 15}


@app.post('/api/mm/poll')
def mm_poll(b: In):
    with LOCK:
        c = db(); uid = who(c, b); q = QUEUE.get(uid); now = time.time()
        if not q: return {'gone': 1}
        q['seen'] = now
        if q.get('bid'): QUEUE.pop(uid, None); return {'bid': q['bid']}
        if now - q['ts'] > 15:
            QUEUE.pop(uid, None); s = load(c, uid); spend_energy(s, 'duel')
            bt = E.new_battle(bid_new(), 'duel', [player_fighter(c, 0, 0, uid, s), ghost_from(c, 1, 1, s, [uid])], {'ghost': 1})
            BATTLES[bt['id']] = bt; save(c, uid, s); put_battle(c, bt)
            return {'bid': bt['id']}
        others = sum(1 for k, x in QUEUE.items() if k != uid and not x.get('bid'))
        return {'left': int(15 - (now - q['ts'])), 'others': others}


@app.post('/api/mm/cancel')
def mm_cancel(b: In):
    with LOCK:
        c = db(); uid = who(c, b); q = QUEUE.get(uid)
        if q and not q.get('bid'): QUEUE.pop(uid, None)
        return {'ok': 1}


# ---------------- 2v2 rooms with a friend ----------------
def room_pub(c, code, r):
    return {'code': code, 'host': uinfo(c, r['host']), 'guest': uinfo(c, r['guest']) if r.get('guest') else None, 'bid': r.get('bid'),
            'link': f"https://t.me/{BOT['username']}?start=room_{code}" if BOT['username'] else '', 'url': f'{GAME_URL}?room={code}'}


@app.post('/api/room/create')
def room_create(b: In):
    with LOCK:
        c = db(); uid = who(c, b)
        for k, r in list(ROOMS.items()):
            if r['host'] == uid and not r.get('bid'): return room_pub(c, k, r)
            if time.time() - r['ts'] > 1800: ROOMS.pop(k, None)
        code = ''.join(RNG.choice(string.ascii_uppercase + string.digits) for _ in range(5))
        ROOMS[code] = {'host': uid, 'guest': None, 'ts': time.time()}
        return room_pub(c, code, ROOMS[code])


class RoomIn(In):
    code: str = ''


@app.post('/api/room/join')
def room_join(b: RoomIn):
    with LOCK:
        c = db(); uid = who(c, b); code = b.code.strip().upper(); r = ROOMS.get(code)
        if not r: raise HTTPException(404, 'room')
        if r['host'] != uid:
            if r.get('guest') and r['guest'] != uid: raise HTTPException(400, 'full')
            r['guest'] = uid
            for a, z in ((uid, r['host']), (r['host'], uid)): c.execute('insert or ignore into friends values(?,?,?)', (a, z, int(time.time())))
        return room_pub(c, code, r)


@app.post('/api/room/poll')
def room_poll(b: RoomIn):
    with LOCK:
        c = db(); uid = who(c, b); r = ROOMS.get(b.code.strip().upper())
        if not r or uid not in (r['host'], r.get('guest')): return {'gone': 1}
        r['ts'] = time.time(); return room_pub(c, b.code.upper(), r)


@app.post('/api/room/start')
def room_start(b: RoomIn):
    with LOCK:
        c = db(); uid = who(c, b); code = b.code.strip().upper(); r = ROOMS.get(code)
        if not r or r['host'] != uid or not r.get('guest'): raise HTTPException(400, 'room')
        if r.get('bid'): return room_pub(c, code, r)
        sh, sg = load(c, r['host']), load(c, r['guest'])
        for s in (sh, sg):
            if s['energy'] < C.MODES['team']['energy']: raise HTTPException(400, 'energy')
        spend_energy(sh, 'team'); spend_energy(sg, 'team')
        avg = {'rating': (sh['rating'] + sg['rating']) // 2, 'lvl': max(sh['lvl'], sg['lvl'])}
        fs = [player_fighter(c, 0, 0, r['host'], sh), ghost_from(c, 1, 1, avg, [r['host'], r['guest']]),
              player_fighter(c, 2, 0, r['guest'], sg), ghost_from(c, 3, 1, avg, [r['host'], r['guest']])]
        for f in fs:
            if f['kind'] == 'ghost': f['uid'] = f.get('uid') or 0
        bt = E.new_battle(bid_new(), 'team', fs, {'room': code}); BATTLES[bt['id']] = bt
        r['bid'] = bt['id']; save(c, r['host'], sh); save(c, r['guest'], sg); put_battle(c, bt)
        return room_pub(c, code, r)


@app.post('/api/room/leave')
def room_leave(b: RoomIn):
    with LOCK:
        c = db(); uid = who(c, b); code = b.code.strip().upper(); r = ROOMS.get(code)
        if r and not r.get('bid'):
            if r['host'] == uid: ROOMS.pop(code, None)
            elif r.get('guest') == uid: r['guest'] = None
        return {'ok': 1}


# ======================= ADMIN / CRM (Russian) =======================
def adm(c, tok):
    if not tok: raise HTTPException(401, 'login')
    r = c.execute('select uid from sessions where token=? and exp>?', (tok, int(time.time()))).fetchone()
    if not r or not c.execute('select 1 from admins where uid=?', (r['uid'],)).fetchone(): raise HTTPException(401, 'login')
    return r['uid']


def set_cookie(resp, tok):
    resp.set_cookie('ks_adm', tok, max_age=30 * 86400, httponly=True, secure=True, samesite='none', path='/'); return resp


@app.get('/api/admin/login')
def admin_login(t: str):
    c = db(); r = c.execute('select uid from sessions where token=? and exp>?', ('L' + t, int(time.time()))).fetchone()
    if not r: return Response('Ссылка устарела. Отправь боту /admin ещё раз.', media_type='text/plain; charset=utf-8', status_code=401)
    c.execute('delete from sessions where token=?', ('L' + t,)); tok = secrets.token_urlsafe(32)
    c.execute('insert into sessions values(?,?,?)', (tok, r['uid'], int(time.time()) + 30 * 86400))
    return set_cookie(RedirectResponse('/api/admin/ui', 302), tok)


@app.post('/api/admin/tglogin')
def admin_tglogin(b: In):
    u = verify(b.init); c = db()
    if not c.execute('select 1 from admins where uid=?', (u['id'],)).fetchone(): raise HTTPException(403, 'not admin')
    tok = secrets.token_urlsafe(32); c.execute('insert into sessions values(?,?,?)', (tok, u['id'], int(time.time()) + 30 * 86400))
    return set_cookie(Response('{"ok":true}', media_type='application/json'), tok)


@app.get('/api/admin/ui')
def admin_ui():
    return HTMLResponse(open(os.path.join(HERE, 'admin.html'), encoding='utf-8').read(), headers={'Cache-Control': 'no-store, no-cache, must-revalidate'})


@app.get('/api/admin/me')
def admin_me(ks_adm: str = Cookie(None)):
    c = db(); uid = adm(c, ks_adm); return {'uid': uid, 'name': uinfo(c, uid)['name']}


@app.get('/api/admin/stats')
def admin_stats(ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm); now = int(time.time()); d0 = today(now)
    one = lambda q, *a: c.execute(q, a).fetchone()[0] or 0
    days = [today(now - i * 86400) for i in range(13, -1, -1)]
    reg = {r[0]: r[1] for r in c.execute("select strftime('%Y-%m-%d', created, 'unixepoch'), count(*) from users where created>? and id>0 group by 1", (now - 15 * 86400,))}
    act = {r[0]: (r[1], r[2]) for r in c.execute('select day, count(*), sum(battles) from daily where day>=? group by day', (days[0],))}
    rev = {r[0]: r[1] for r in c.execute("select strftime('%Y-%m-%d', ts, 'unixepoch'), sum(stars) from payments where ts>? group by 1", (now - 15 * 86400,))}
    modes = {r[0]: r[1] for r in c.execute('select mode, count(*) from battles where ts>? group by mode', (now - 86400,))}
    return {'users': one('select count(*) from users where id>0'), 'guests': one('select count(*) from users where id<0'),
            'new_today': reg.get(d0, 0), 'dau': act.get(d0, (0, 0))[0], 'battles_today': act.get(d0, (0, 0))[1] or 0,
            'stars_total': one('select sum(stars) from payments'), 'stars_today': rev.get(d0, 0), 'payers': one('select count(distinct uid) from payments'),
            'bot_users': one('select count(*) from users where bot=1 and blocked=0'), 'wau': one('select count(distinct uid) from daily where day>=?', today(now - 6 * 86400)),
            'live': sum(1 for b in BATTLES.values() if not b['over']), 'queue': len(QUEUE), 'rooms': len(ROOMS), 'modes': modes,
            'packs': one('select count(*) from opens where ts>?', now - 86400),
            'chart': [{'d': d[5:], 'new': reg.get(d, 0), 'dau': act.get(d, (0, 0))[0], 'battles': act.get(d, (0, 0))[1] or 0, 'stars': rev.get(d, 0)} for d in days],
            'ranks': [{'r': C.RANKS[i][2], 'n': one('select count(*) from users where state is not null and rating>=? and rating<?', C.RANKS[i][0],
                                                     C.RANKS[i + 1][0] if i + 1 < len(C.RANKS) else 10 ** 9)} for i in range(len(C.RANKS))]}


@app.get('/api/admin/users')
def admin_users(q: str = '', sort: str = 'seen', page: int = 0, ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm)
    order = {'seen': 'seen desc', 'rating': 'rating desc', 'created': 'created desc', 'stars': 'stars desc', 'lvl': 'lvl desc'}.get(sort, 'seen desc')
    w, a = '', []
    if q:
        w = 'where name like ? or username like ? or cast(id as text)=?'; a = [f'%{q}%', f'%{q.lstrip("@")}%', q]
    rows = c.execute(f'select id,name,username,rating,lvl,gold,gems,stars,wins,battles,seen,created,banned,bot from users {w} order by {order} limit 50 offset ?', a + [page * 50]).fetchall()
    return {'rows': [dict(r) for r in rows], 'total': c.execute(f'select count(*) from users {w}', a).fetchone()[0]}


@app.get('/api/admin/user/{uid}')
def admin_user(uid: int, ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm)
    u = c.execute('select id,name,username,photo,lang,created,seen,banned,bot,blocked,ref_by,stars,battles from users where id=?', (uid,)).fetchone()
    if not u: raise HTTPException(404)
    s = load(c, uid)
    return {'u': dict(u), 's': {k: s[k] for k in ('gold', 'gems', 'energy', 'xp', 'lvl', 'rating', 'wins', 'losses', 'deck', 'cards')} | {'prem': s['pass']['prem'], 'pass_xp': s['pass']['xp']},
            'friends': c.execute('select count(*) from friends where a=?', (uid,)).fetchone()[0],
            'pays': [dict(r) for r in c.execute('select item,stars,ts from payments where uid=? order by ts desc', (uid,))],
            'opens': [dict(r) for r in c.execute('select pack,cards,ts from opens where uid=? order by id desc limit 15', (uid,))],
            'battles': [{'mode': r['mode'], 'ts': r['ts'], 'done': r['done']} for r in c.execute('select mode,ts,done from battles where uids like ? order by ts desc limit 15', (f'%,{uid},%',))]}


class GrantIn(BaseModel):
    uid: int
    gold: int = 0
    gems: int = 0
    energy: int = 0
    pack: str = ''
    card: str = ''
    prem: int = -1


@app.post('/api/admin/grant')
def admin_grant(g: GrantIn, ks_adm: str = Cookie(None)):
    with LOCK:
        c = db(); adm(c, ks_adm); s = load(c, g.uid)
        s['gold'] = max(0, s['gold'] + g.gold); s['gems'] = max(0, s['gems'] + g.gems); s['energy'] = max(0, s['energy'] + g.energy)
        if g.pack in C.PACKS: open_pack(c, g.uid, s, g.pack)
        if g.card in C.CARDS: add_card(s, g.card)
        if g.prem in (0, 1): s['pass']['prem'] = g.prem
        save(c, g.uid, s); return {'ok': 1}


class Flag(BaseModel):
    v: int = 1


@app.post('/api/admin/user/{uid}/ban')
def admin_ban(uid: int, f: Flag, ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm); c.execute('update users set banned=? where id=?', (f.v, uid)); return {'ok': 1}


@app.post('/api/admin/user/{uid}/reset')
def admin_reset(uid: int, ks_adm: str = Cookie(None)):
    with LOCK:
        c = db(); adm(c, ks_adm); save(c, uid, new_state()); return {'ok': 1}


class MailIn(BaseModel):
    uid: int = 0
    all: int = 0
    title: str = ''
    text: str = ''
    gold: int = 0
    gems: int = 0
    pack: str = ''


@app.post('/api/admin/mail')
def admin_mail(m: MailIn, ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm)
    att = json.dumps({k: v for k, v in (('gold', m.gold), ('gems', m.gems), ('pack', m.pack if m.pack in C.PACKS else '')) if v})
    ids = [r[0] for r in c.execute('select id from users where state is not null and banned=0')] if m.all else [m.uid]
    for i in ids: c.execute('insert into mail(uid,ts,title,text,att) values(?,?,?,?,?)', (i, int(time.time()), m.title, m.text, att))
    return {'ok': 1, 'n': len(ids)}


class Msg(BaseModel):
    text: str
    uid: int = 0
    button: int = 1


@app.post('/api/admin/message')
def admin_message(m: Msg, ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm)
    kb = {'inline_keyboard': [[{'text': 'Играть', 'web_app': {'url': GAME_URL + '?v=' + VERSION}}]]} if m.button else None
    try: tg('sendMessage', chat_id=m.uid, text=m.text, parse_mode='HTML', **({'reply_markup': kb} if kb else {})); return {'ok': 1}
    except Exception as e: return {'ok': 0, 'err': str(e)}


@app.post('/api/admin/broadcast')
def admin_broadcast(m: Msg, ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm)
    ids = [r[0] for r in c.execute('select id from users where bot=1 and blocked=0 and banned=0 and id>0')]
    bid = c.execute('insert into broadcasts(text,created,total,status) values(?,?,?,?)', (m.text, int(time.time()), len(ids), 'run')).lastrowid

    def run():
        cc = db(); sent = failed = 0
        for i in ids:
            try:
                lg = lang_of((cc.execute('select lang from users where id=?', (i,)).fetchone() or {'lang': ''})['lang'])
                kb = {'inline_keyboard': [[{'text': PLAY[lg], 'web_app': {'url': GAME_URL + '?v=' + VERSION}}]]}
                tg('sendMessage', chat_id=i, text=m.text, parse_mode='HTML', **({'reply_markup': kb} if m.button else {})); sent += 1
            except Exception as e:
                failed += 1
                if '403' in str(e): cc.execute('update users set blocked=1 where id=?', (i,))
            cc.execute('update broadcasts set sent=?, failed=? where id=?', (sent, failed, bid)); time.sleep(0.05)
        cc.execute('update broadcasts set status=? where id=?', ('done', bid))
    threading.Thread(target=run, daemon=True).start()
    return {'ok': 1, 'total': len(ids)}


@app.get('/api/admin/broadcasts')
def admin_broadcasts(ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm); return {'rows': [dict(r) for r in c.execute('select * from broadcasts order by id desc limit 30')]}


class PromoNew(BaseModel):
    code: str
    gold: int = 0
    gems: int = 0
    pack: str = ''
    max_uses: int = 0
    days: int = 0


@app.get('/api/admin/promos')
def admin_promos(ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm); return {'rows': [dict(r) for r in c.execute('select * from promos order by created desc')]}


@app.post('/api/admin/promos')
def admin_promo_add(p: PromoNew, ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm); now = int(time.time()); code = p.code.strip().upper()
    if not code: raise HTTPException(400, 'code')
    c.execute('insert or replace into promos(code,gold,gems,pack,max_uses,used,expires,created) values(?,?,?,?,?,0,?,?)',
              (code, p.gold, p.gems, p.pack if p.pack in C.PACKS else '', p.max_uses, now + p.days * 86400 if p.days else 0, now))
    return {'ok': 1}


@app.delete('/api/admin/promos/{code}')
def admin_promo_del(code: str, ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm); c.execute('delete from promos where code=?', (code,)); return {'ok': 1}


@app.get('/api/admin/payments')
def admin_payments(ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm)
    return {'rows': [dict(r) for r in c.execute('select p.*, u.name, u.username from payments p left join users u on u.id=p.uid order by ts desc limit 200')]}


@app.get('/api/admin/odds')
def admin_odds(ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm)
    opened = {}
    for (cards,) in c.execute('select cards from opens where ts>?', (int(time.time()) - 30 * 86400,)):
        for x in cards.split(','):
            if x in C.CARDS: r = C.CARDS[x][2]; opened[r] = opened.get(r, 0) + 1
    return {'odds': setting(c, 'odds', C.ODDS), 'default': C.ODDS, 'opened': opened, 'packs': C.PACKS}


class OddsIn(BaseModel):
    C: float
    R: float
    E: float
    L: float


@app.post('/api/admin/odds')
def admin_odds_set(o: OddsIn, ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm)
    v = {'C': o.C, 'R': o.R, 'E': o.E, 'L': o.L}
    if min(v.values()) < 0 or sum(v.values()) <= 0: raise HTTPException(400, 'odds')
    tot = sum(v.values()); v = {k: round(x * 100 / tot, 2) for k, x in v.items()}
    c.execute('insert or replace into settings values(?,?)', ('odds', json.dumps(v))); return {'ok': 1, 'odds': v}


@app.get('/api/admin/battles')
def admin_battles(ks_adm: str = Cookie(None)):
    c = db(); adm(c, ks_adm); out = []
    for b in sorted(BATTLES.values(), key=lambda x: -x['ts'])[:60]:
        out.append({'id': b['id'], 'mode': b['mode'], 'ts': b['ts'], 'round': b['round'], 'over': b['over'],
                    'f': [{'name': f['name'], 'kind': f['kind'], 'hp': f['hp'], 'mx': f['mx'], 'team': f['team']} for f in b['f']]})
    return {'rows': out}


# ======================= Telegram bot =======================
def tg(method, **params):
    req = urllib.request.Request(f'https://api.telegram.org/bot{BOT_TOKEN}/{method}', data=json.dumps(params).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=40) as r: return json.loads(r.read())


def set_avatar(path):
    b = '----ks' + secrets.token_hex(8); data = open(path, 'rb').read()
    body = (f'--{b}\r\nContent-Disposition: form-data; name="photo"\r\n\r\n' + json.dumps({'type': 'static', 'photo': 'attach://av'}) +
            f'\r\n--{b}\r\nContent-Disposition: form-data; name="av"; filename="av.jpg"\r\nContent-Type: image/jpeg\r\n\r\n').encode() + data + f'\r\n--{b}--\r\n'.encode()
    req = urllib.request.Request(f'https://api.telegram.org/bot{BOT_TOKEN}/setMyProfilePhoto', data=body, headers={'Content-Type': f'multipart/form-data; boundary={b}'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r: return json.loads(r.read())
    except Exception as e: return {'ok': False, 'err': str(e)}


RU_CODES = ('ru', 'uk', 'be', 'kk', 'ky', 'uz', 'tg', 'hy', 'az', 'ka')
lang_of = lambda code: 'ru' if (code or '')[:2] in RU_CODES else 'en'
PLAY = {'ru': 'Играть', 'en': 'Play'}
BOT_DESC = {
    'en': ('Dreadroll — a dark fantasy dice-and-card battler, right inside Telegram.\n\n'
           'Roll three dice, send each to Attack, Defense or Mana, then play cards from your hand to crush the enemy.\n\n'
           '45 cards of four suits: Bones, Blood, Runes and Shadows\nLive duels and 2v2 with a friend\nDaily boss and the Dark Labyrinth\nBattle pass, packs and ranked ladder\n\n'
           'No download. Tap Play to start.'),
    'ru': ('Dreadroll — мрачный фэнтези-баттлер на кубиках и картах прямо в Telegram.\n\n'
           'Бросай три кости, отправляй каждую в Атаку, Защиту или Ресурс и разыгрывай карты, чтобы сокрушить врага.\n\n'
           '45 карт четырёх мастей: Кости, Кровь, Руны и Тени\nЖивые дуэли и Командный 2 на 2 с другом\nБосс и Тёмный лабиринт\nБоевой пропуск, паки карт и рейтинг\n\n'
           'Без скачивания. Жми «Играть».')}
BOT_SHORT = {'en': 'Dark fantasy dice & card battler. Duels, 2v2 with friends, bosses. No download.',
             'ru': 'Мрачный баттлер на кубиках и картах. Дуэли, Командный 2 на 2 с другом, Босс. Без скачивания.'}


def start_text(name, lg, room=''):
    if lg == 'ru':
        t = (f'<b>{name}, судьба брошена.</b>\n\n'
             'Бросай три кости и решай, что каждая сделает: ударит, защитит или даст ману для карт.\n\n'
             '<b>Что внутри</b>\n— Дуэль с живыми игроками\n— Командный 2 на 2 вместе с другом\n— Босс и Тёмный лабиринт\n— 45 карт и Боевой пропуск')
        return t + (f'\n\n<b>Друг зовёт тебя в бой 2 на 2.</b> Комната {room}.' if room else '')
    t = (f'<b>{name}, fate has been cast.</b>\n\n'
         'Roll three dice and decide what each one does: strike, defend or give mana for your cards.\n\n'
         '<b>Inside</b>\n— live duels with real players\n— 2v2 battles together with a friend\n— daily boss and the Dark Labyrinth\n— 45 cards and a battle pass')
    return t + (f'\n\n<b>A friend invites you to a 2v2 battle.</b> Room {room}.' if room else '')


def menu_admin(uid):
    try: tg('setChatMenuButton', chat_id=uid, menu_button={'type': 'web_app', 'text': 'Админка', 'web_app': {'url': f'{GAME_URL}api/admin/ui'}})
    except Exception as e: print('menu', e, flush=True)


def bot_setup():
    me = tg('getMe').get('result', {}); BOT['username'] = me.get('username', '')
    tg('deleteWebhook')
    tg('setChatMenuButton', menu_button={'type': 'web_app', 'text': 'Play', 'web_app': {'url': GAME_URL + '?v=' + VERSION}})
    prof = os.path.join(os.path.dirname(DB), '.botprof'); ph = hashlib.md5(json.dumps([BOT_DESC, BOT_SHORT]).encode()).hexdigest()
    if not os.path.exists(prof) or open(prof).read() != ph:   # names/descriptions only when they change: Telegram rate-limits these calls
        try:
            tg('setMyCommands', commands=[{'command': 'start', 'description': 'Play Dreadroll'}])
            tg('setMyDescription', description=BOT_DESC['en']); tg('setMyShortDescription', short_description=BOT_SHORT['en'])
            for lc in RU_CODES[:3]:
                tg('setMyCommands', commands=[{'command': 'start', 'description': 'Играть в Dreadroll'}], language_code=lc)
                tg('setMyDescription', description=BOT_DESC['ru'], language_code=lc); tg('setMyShortDescription', short_description=BOT_SHORT['ru'], language_code=lc)
                try: tg('setMyName', name='Dreadroll', language_code=lc)
                except Exception: pass
            try: tg('setMyName', name='Dreadroll')
            except Exception as e: print('name', e, flush=True)
            open(prof, 'w').write(ph)
        except Exception as e: print('bot profile', e, flush=True)
    for (aid,) in db().execute('select uid from admins').fetchall(): menu_admin(aid)
    av = os.path.join(HERE, 'avatar.jpg'); mark = os.path.join(os.path.dirname(DB), '.avatar')
    if os.path.exists(av):
        h = hashlib.md5(open(av, 'rb').read()).hexdigest()
        if not os.path.exists(mark) or open(mark).read() != h:
            r = set_avatar(av); print('avatar', r, flush=True)
            if r.get('ok'): open(mark, 'w').write(h)


def on_message(m):
    fr = m.get('from') or {}; txt = m.get('text', '') or ''; cid = m['chat']['id']
    if not fr.get('id'): return
    c = db(); now = int(time.time())
    name = (' '.join(x for x in [fr.get('first_name'), fr.get('last_name')] if x) or fr.get('username') or 'Player')[:40]
    c.execute('insert into users(id,name,username,seen,created,bot,lang) values(?,?,?,?,?,1,?) on conflict(id) do update set bot=1, blocked=0',
              (fr['id'], name, fr.get('username'), now, now, fr.get('language_code')))
    lg = lang_of(fr.get('language_code'))
    sp = m.get('successful_payment')
    if sp:
        try:
            _, item, uid, _n = sp['invoice_payload'].split(':')
            if grant_item(c, int(uid), item, sp['total_amount'], sp['telegram_payment_charge_id']):
                tg('sendMessage', chat_id=cid, text='Оплата прошла, награда уже в игре.' if lg == 'ru' else 'Payment received, your reward is in the game.')
        except Exception as e: print('pay', e, flush=True)
        return
    if txt.startswith('/admin'):
        if not c.execute('select 1 from admins').fetchone(): c.execute('insert into admins values(?)', (fr['id'],))
        if c.execute('select 1 from admins where uid=?', (fr['id'],)).fetchone():
            menu_admin(fr['id'])
            t = secrets.token_urlsafe(24); c.execute('insert into sessions values(?,?,?)', ('L' + t, fr['id'], now + 600))
            tg('sendMessage', chat_id=cid, text='<b>Админ-панель Dreadroll</b>\n\nВ Telegram — первая кнопка. Для браузера на компьютере — вторая: ссылка одноразовая, действует 10 минут.',
               parse_mode='HTML', reply_markup={'inline_keyboard': [[{'text': 'Открыть админ-панель', 'web_app': {'url': f'{GAME_URL}api/admin/ui?v={now}'}}],
                                                                    [{'text': 'Ссылка для браузера', 'url': f'{GAME_URL}api/admin/login?t={t}'}]]})
        return
    if not txt.startswith('/start'): return
    arg = txt.split(maxsplit=1)[1] if ' ' in txt else ''
    q = f'?v={VERSION}'; room = ''
    if arg.startswith('ref_'): q += f'&ref={arg[4:]}'
    if arg.startswith('room_'): room = arg[5:12]; q += f'&room={room}'
    url = GAME_URL + q
    first = fr.get('first_name') or ('Игрок' if lg == 'ru' else 'Player')
    is_adm = c.execute('select 1 from admins where uid=?', (cid,)).fetchone()
    if not is_adm:
        try: tg('setChatMenuButton', chat_id=cid, menu_button={'type': 'web_app', 'text': PLAY[lg], 'web_app': {'url': GAME_URL + f'?v={VERSION}'}})
        except Exception: pass
    kb = {'inline_keyboard': [[{'text': PLAY[lg], 'web_app': {'url': url}}]] + ([[{'text': 'Админ-панель', 'web_app': {'url': f'{GAME_URL}api/admin/ui'}}]] if is_adm else [])}
    try: tg('sendPhoto', chat_id=cid, photo=f'{GAME_URL}art/banner.jpg?v={VERSION}', caption=start_text(first, lg, room), parse_mode='HTML', reply_markup=kb)
    except Exception as e:
        print('photo', e, flush=True); tg('sendMessage', chat_id=cid, text=start_text(first, lg, room), parse_mode='HTML', reply_markup=kb)


def bot_loop():
    if not BOT_TOKEN: return
    try: bot_setup()
    except Exception as e: print('bot setup', e, flush=True)
    off = 0
    while True:
        try:
            res = tg('getUpdates', offset=off, timeout=30, allowed_updates=['message', 'pre_checkout_query'])
            for up in res.get('result', []):
                off = up['update_id'] + 1
                try:
                    if up.get('pre_checkout_query'):
                        q = up['pre_checkout_query']; parts = q.get('invoice_payload', '').split(':'); ok = len(parts) > 1 and parts[1] in C.STARS
                        tg('answerPreCheckoutQuery', pre_checkout_query_id=q['id'], ok=ok, **({} if ok else {'error_message': 'Unknown item'}))
                    elif up.get('message'): on_message(up['message'])
                except Exception as e: print('update', e, flush=True)
        except Exception as e:
            print('bot', e, flush=True); time.sleep(5)


@app.on_event('startup')
def _start():
    db()
    threading.Thread(target=bot_loop, daemon=True).start()
