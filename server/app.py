"""Kingdice API: server-authoritative dice board game for Telegram Mini Apps + bot + Russian admin CRM."""
import hashlib, hmac, json, os, random, secrets, sqlite3, threading, time, urllib.request
from urllib.parse import parse_qsl
from fastapi import FastAPI, HTTPException, Response, Cookie
from fastapi.responses import HTMLResponse, RedirectResponse
from pydantic import BaseModel
import game as G

BOT_TOKEN = os.environ.get('BOT_TOKEN', '')
VERSION = '1.0.0'
DB = os.environ.get('KD_DB', os.path.join(os.path.dirname(__file__), 'kd.db'))
GAME_URL = os.environ.get('GAME_URL', 'https://kingdice.89-208-113-147.sslip.io/')
HERE = os.path.dirname(os.path.abspath(__file__))
app = FastAPI()
LOCK = threading.RLock()          # one uvicorn worker: a process lock keeps every read-modify-write atomic
BOT = {'username': ''}
RNG = random.SystemRandom()


def db():
    c = sqlite3.connect(DB, timeout=15, isolation_level=None, check_same_thread=False); c.row_factory = sqlite3.Row
    c.execute('pragma journal_mode=wal')
    c.executescript('''
      create table if not exists users(id integer primary key, name text, username text, photo text, lang text, ui_lang text, created integer, seen integer,
        banned integer default 0, bot integer default 0, blocked integer default 0, ref_by integer, gtok text, state text,
        coins integer default 0, nw integer default 0, city integer default 0, dice integer default 0, stars integer default 0, notified integer default 0);
      create index if not exists u_nw on users(nw);
      create index if not exists u_seen on users(seen);
      create table if not exists friends(a integer, b integer, ts integer, primary key(a, b));
      create table if not exists news(id integer primary key autoincrement, uid integer, ts integer, type text, actor integer, actor_name text, amount integer,
        result text, seen integer default 0, revenged integer default 0);
      create index if not exists news_uid on news(uid, ts);
      create table if not exists daily(day text, uid integer, rolls integer default 0, primary key(day, uid));
      create table if not exists payments(charge text primary key, uid integer, pack text, stars integer, ts integer);
      create table if not exists promos(code text primary key, dice integer, coins integer, max_uses integer, used integer default 0, expires integer, created integer);
      create table if not exists promo_uses(code text, uid integer, ts integer, primary key(code, uid));
      create table if not exists admins(uid integer primary key);
      create table if not exists sessions(token text primary key, uid integer, exp integer);
      create table if not exists broadcasts(id integer primary key autoincrement, text text, created integer, total integer default 0, sent integer default 0,
        failed integer default 0, status text);
      create table if not exists gifts(id integer primary key autoincrement, frm integer, to_uid integer, card text, ts integer);
    ''')
    return c


def today(ts=None): return time.strftime('%Y-%m-%d', time.gmtime(ts or time.time()))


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
    g: str = ''          # guest token for browser play outside Telegram


def who(c, b: In):
    """Returns user row id; creates/updates the user. Raises on banned."""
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
    else:
        raise HTTPException(401, 'auth')
    r = c.execute('select banned from users where id=?', (uid,)).fetchone()
    if r['banned']: raise HTTPException(403, 'banned')
    return uid


@app.post('/api/guest')
def guest():
    c = db(); tok = secrets.token_urlsafe(24); now = int(time.time())
    uid = -RNG.randint(10 ** 9, 10 ** 10)
    c.execute('insert into users(id,name,created,seen,gtok) values(?,?,?,?,?)', (uid, 'Guest', now, now, tok))
    return {'g': tok}


def load(c, uid):
    r = c.execute('select state from users where id=?', (uid,)).fetchone()
    s = json.loads(r['state']) if r and r['state'] else G.new_state()
    for k, v in G.new_state().items(): s.setdefault(k, v)
    return G.regen(s)


def save(c, uid, s):
    s['nw'] = G.networth(s)
    c.execute('update users set state=?, coins=?, nw=?, city=?, dice=? where id=?', (json.dumps(s, separators=(',', ':')), s['coins'], s['nw'], s['city'], s['dice'], uid))


def uinfo(c, uid):
    r = c.execute('select id,name,username,photo from users where id=?', (uid,)).fetchone()
    return dict(r) if r else {'id': uid, 'name': '?'}


# ---------------- targets ----------------
def target_public(t, kind):
    d = {k: t.get(k) for k in ('id', 'name', 'photo', 'city', 'b', 'dmg', 'npc', 'revenge', 'friend')}
    d['kinds'] = G.bld_kinds(t['city']); d['city_name'] = G.CITIES[t['city'] % len(G.CITIES)]
    if kind == 'heist': d.pop('b', None); d.pop('dmg', None)
    return d


def pick_target(c, uid, s, kind):
    now = int(time.time())
    cand = []
    rev = c.execute('select actor from news where uid=? and actor>0 and revenged=0 and ts>? and type in ("attack","heist") order by ts desc limit 3', (uid, now - 48 * 3600)).fetchall()
    if rev and RNG.random() < 0.6:
        cand = [(r['actor'], 'revenge') for r in rev]
    if not cand:
        fr = c.execute('select u.id, u.coins from friends f join users u on u.id=f.b where f.a=? and u.banned=0 and u.state is not null and u.nw>0', (uid,)).fetchall()
        if fr and RNG.random() < 0.75:
            fr = sorted(fr, key=lambda r: -r['coins']) if kind == 'heist' else fr
            cand = [(r['id'], 'friend') for r in (fr[:3] if kind == 'heist' else fr)]
    if not cand:
        rows = c.execute('select id from users where id!=? and banned=0 and state is not null and nw>0 and seen>? order by random() limit 8', (uid, now - 14 * 86400)).fetchall()
        if rows and RNG.random() < 0.7: cand = [(r['id'], '') for r in rows]
    if cand:
        tid, tag = RNG.choice(cand)
        ts = load(c, tid); i = uinfo(c, tid)
        t = {'id': tid, 'name': i['name'], 'photo': i.get('photo'), 'city': ts['city'], 'b': ts['b'], 'dmg': ts['dmg'], 'coins': ts['coins']}
        if tag == 'revenge': t['revenge'] = 1
        if tag == 'friend': t['friend'] = 1
        if not any(ts['b']) and kind == 'attack': t = G.npc_target(s, kind, RNG)
        return t
    return G.npc_target(s, kind, RNG)


def notify(c, vid, text):
    """Bot push to the victim, at most once per 10 minutes."""
    if not BOT_TOKEN or vid <= 0: return
    r = c.execute('select bot, blocked, notified, lang from users where id=?', (vid,)).fetchone()
    if not r or not r['bot'] or r['blocked'] or time.time() - (r['notified'] or 0) < 600: return
    c.execute('update users set notified=? where id=?', (int(time.time()), vid))
    lg = lang_of(r['lang'])
    def go():
        try: tg('sendMessage', chat_id=vid, text=text[lg], parse_mode='HTML', reply_markup={'inline_keyboard': [[{'text': REVENGE[lg], 'web_app': {'url': GAME_URL + '?v=' + VERSION}}]]})
        except Exception as e:
            if '403' in str(e): db().execute('update users set blocked=1 where id=?', (vid,))
    threading.Thread(target=go, daemon=True).start()


def fmt(n):
    n = int(n)
    for d, s in ((10 ** 9, 'B'), (10 ** 6, 'M'), (10 ** 3, 'K')):
        if abs(n) >= d: v = n / d; return (f'{v:.1f}'.rstrip('0').rstrip('.') if v < 100 else f'{int(v)}') + s
    return str(n)


# ---------------- player API ----------------
class StateIn(In):
    ref: str = ''


def apply_ref(c, uid, ref):
    try: rid = int(ref)
    except Exception: return None
    r = c.execute('select ref_by, created from users where id=?', (uid,)).fetchone()
    if rid == uid or uid <= 0 or r['ref_by'] or time.time() - (r['created'] or 0) > 3600: return None
    if not c.execute('select 1 from users where id=? and state is not null', (rid,)).fetchone(): return None
    c.execute('update users set ref_by=? where id=?', (rid, uid))
    now = int(time.time())
    c.execute('insert or ignore into friends values(?,?,?)', (uid, rid, now)); c.execute('insert or ignore into friends values(?,?,?)', (rid, uid, now))
    rs = load(c, rid); rs['dice'] += G.REF_DICE; save(c, rid, rs)
    me = uinfo(c, uid)['name']
    c.execute('insert into news(uid,ts,type,actor,actor_name,amount) values(?,?,?,?,?,?)', (rid, now, 'friend', uid, me, G.REF_DICE))
    return G.REF_DICE


def full(c, uid, s, extra=None):
    u = c.execute('select name, photo, ui_lang, lang from users where id=?', (uid,)).fetchone()
    news = [dict(r) for r in c.execute('select id,ts,type,actor,actor_name,amount,result from news where uid=? and seen=0 order by id desc limit 10', (uid,))]
    nf = c.execute('select count(*) from friends where a=?', (uid,)).fetchone()[0]
    out = {'s': G.public_state(s), 'me': {'id': uid, 'name': u['name'], 'photo': u['photo'], 'lang': u['ui_lang'] or ''}, 'news': news, 'friends': nf,
           'invite': f'https://t.me/{BOT["username"]}?start=ref_{uid}' if BOT['username'] and uid > 0 else '', 'board': G.BOARD,
           'mults': G.MULTS, 'packs': G.PACKS, 'cards': G.CARDS, 'album': {'dice': G.ALBUM_DICE, 'coins': s and G.base(s['city']) * G.ALBUM_COINS_X}}
    if s.get('pending') and s['pending'].get('target'):
        out['pending'] = {'kind': s['pending']['kind'], 'target': target_public(s['pending']['target'], s['pending']['kind']), 'picks': s['pending'].get('picks', [])}
    if extra: out.update(extra)
    return out


@app.post('/api/state')
def state(b: StateIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid)
        extra = {}
        if b.ref:
            g = apply_ref(c, uid, b.ref.replace('ref_', ''))
            if g: s['dice'] += g; extra['ref_bonus'] = g
        save(c, uid, s)
        return full(c, uid, s, extra)


class RollIn(In):
    mult: int = 1


@app.post('/api/roll')
def roll(b: RollIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid)
        out = G.roll(s, b.mult, RNG)
        if out.get('err') == 'pending' and s['pending'] and not s['pending'].get('target'): s['pending'] = None; out = G.roll(s, b.mult, RNG)
        if out.get('err'): save(c, uid, s); return {'err': out['err'], **full(c, uid, s)}
        if out.get('pending'):
            t = pick_target(c, uid, s, out['pending']); s['pending']['target'] = t
            if out['pending'] == 'heist':
                s['pending']['vals'] = G.heist_pot(s, t['coins'], b.mult, RNG); s['pending']['picks'] = []
        c.execute('insert into daily(day,uid,rolls) values(?,?,1) on conflict(day,uid) do update set rolls=rolls+1', (today(), uid))
        save(c, uid, s)
        return {'r': out, **full(c, uid, s)}


class AttackIn(In):
    b: int = 0


@app.post('/api/attack')
def attack(b: AttackIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); p = s.get('pending')
        if not p or p['kind'] != 'attack' or not p.get('target'): return {'err': 'none', **full(c, uid, s)}
        t = p['target']; bi = max(0, min(G.B_PER_CITY - 1, b.b)); now = int(time.time())
        if t.get('npc'):
            res = 'blocked' if t.get('shields') else ('empty' if t['b'][bi] <= 0 else 'damaged')
        else:
            vs = load(c, t['id']); res = G.damage(vs, bi); save(c, t['id'], vs)
            me = uinfo(c, uid)['name']
            c.execute('insert into news(uid,ts,type,actor,actor_name,amount,result) values(?,?,?,?,?,?,?)', (t['id'], now, 'attack', uid, me, bi, res))
            if t.get('revenge'): c.execute('update news set revenged=1 where uid=? and actor=?', (uid, t['id']))
            kind = vs and G.bld_kinds(vs['city'])[bi]
            notify(c, t['id'], {'en': f'<b>{me}</b> attacked your city!' + (' Your shield held.' if res == 'blocked' else f' Your {kind} was hit.'),
                                'ru': f'<b>{me}</b> атаковал твой город!' + (' Щит выдержал.' if res == 'blocked' else ' Здание повреждено.')})
        lvl = t['b'][bi] if t.get('b') else 0
        g = G.attack_reward(s, p['mult'], res == 'blocked', lvl); s['coins'] += g; s['pending'] = None
        save(c, uid, s)
        return {'res': {'result': res, 'coins': g, 'b': bi, 'target': target_public(t, 'attack')}, **full(c, uid, s)}


class DigIn(In):
    i: int = 0


@app.post('/api/heist')
def heist(b: DigIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); p = s.get('pending')
        if not p or p['kind'] != 'heist' or not p.get('target'): return {'err': 'none', **full(c, uid, s)}
        if not (0 <= b.i < 9) or b.i in p['picks']: return {'err': 'bad', **full(c, uid, s)}
        p['picks'].append(b.i); val = p['vals'][b.i]; out = {'i': b.i, 'v': val}
        if len(p['picks']) >= 3:
            total = sum(p['vals'][i] for i in p['picks']); t = p['target']; now = int(time.time())
            if not t.get('npc'):
                vs = load(c, t['id']); lost = min(vs['coins'], total); vs['coins'] -= lost; save(c, t['id'], vs)
                me = uinfo(c, uid)['name']
                c.execute('insert into news(uid,ts,type,actor,actor_name,amount) values(?,?,?,?,?,?)', (t['id'], now, 'heist', uid, me, lost))
                if t.get('revenge'): c.execute('update news set revenged=1 where uid=? and actor=?', (uid, t['id']))
                notify(c, t['id'], {'en': f'<b>{me}</b> cracked your vault and took <b>{fmt(lost)}</b> coins!', 'ru': f'<b>{me}</b> вскрыл твой сейф и унёс <b>{fmt(lost)}</b> монет!'})
            s['coins'] += total; s['pending'] = None
            out.update({'done': 1, 'total': total, 'vals': p['vals'], 'picks': p['picks'], 'target': target_public(t, 'heist')})
        save(c, uid, s)
        return {'res': out, **full(c, uid, s)}


class BuildIn(In):
    b: int = 0


@app.post('/api/build')
def build(b: BuildIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); out = G.build(s, b.b); save(c, uid, s)
        return {'res': out, **full(c, uid, s)}


@app.post('/api/daily')
def daily(b: In):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); now = int(time.time())
        if now - s['daily_ts'] < G.DAILY_GAP: return {'err': 'wait', **full(c, uid, s)}
        s['daily_ts'] = now; s['dice'] += G.DAILY_DICE; g = G.base(s['city']) * 3; s['coins'] += g; save(c, uid, s)
        return {'res': {'dice': G.DAILY_DICE, 'coins': g}, **full(c, uid, s)}


@app.post('/api/sell')
def sell(b: In):
    """Spare duplicate cards -> dice (rarity x2 each)."""
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); rar = dict(G.CARDS); got = 0
        for cid, n in list(s['cards'].items()):
            if n > 1: got += (n - 1) * rar.get(cid, 1) * 2; s['cards'][cid] = 1
        s['dice'] += got; save(c, uid, s)
        return {'res': {'dice': got}, **full(c, uid, s)}


class GiftIn(In):
    card: str = ''
    to: int = 0


@app.post('/api/gift')
def gift(b: GiftIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); d = today()
        if s['gifts_day'] != d: s['gifts_day'] = d; s['gifts_n'] = 0
        if s['gifts_n'] >= 5: return {'err': 'limit', **full(c, uid, s)}
        if s['cards'].get(b.card, 0) < 2: return {'err': 'nodup', **full(c, uid, s)}
        if not c.execute('select 1 from friends where a=? and b=?', (uid, b.to)).fetchone(): return {'err': 'friend', **full(c, uid, s)}
        s['cards'][b.card] -= 1; s['gifts_n'] += 1; save(c, uid, s)
        fs = load(c, b.to); fs['cards'][b.card] = fs['cards'].get(b.card, 0) + 1; G.album_check(fs); save(c, b.to, fs)
        now = int(time.time()); me = uinfo(c, uid)['name']
        c.execute('insert into gifts(frm,to_uid,card,ts) values(?,?,?,?)', (uid, b.to, b.card, now))
        c.execute('insert into news(uid,ts,type,actor,actor_name,result) values(?,?,?,?,?,?)', (b.to, now, 'gift', uid, me, b.card))
        return {'res': {'ok': 1}, **full(c, uid, s)}


@app.post('/api/friends')
def friends(b: In):
    c = db(); uid = who(c, b)
    rows = [dict(r) for r in c.execute('select u.id,u.name,u.photo,u.city,u.nw,u.seen from friends f join users u on u.id=f.b where f.a=? order by u.nw desc limit 200', (uid,))]
    return {'rows': rows, 'invite': f'https://t.me/{BOT["username"]}?start=ref_{uid}' if BOT['username'] and uid > 0 else '', 'ref_dice': G.REF_DICE}


class TopIn(In):
    scope: str = 'global'


@app.post('/api/top')
def top(b: TopIn):
    c = db(); uid = who(c, b)
    if b.scope == 'friends':
        rows = c.execute('select id,name,photo,city,nw from users where (id=? or id in (select b from friends where a=?)) and banned=0 order by nw desc limit 100', (uid, uid)).fetchall()
    else:
        rows = c.execute('select id,name,photo,city,nw from users where banned=0 and state is not null and id>0 order by nw desc limit 100').fetchall()
    me = c.execute('select nw from users where id=?', (uid,)).fetchone()['nw']
    rank = c.execute('select count(*) from users where nw>? and banned=0 and id>0', (me,)).fetchone()[0] + 1
    return {'rows': [dict(r) for r in rows], 'me': uid, 'rank': rank}


@app.post('/api/news')
def news(b: In):
    c = db(); uid = who(c, b)
    rows = [dict(r) for r in c.execute('select id,ts,type,actor,actor_name,amount,result,seen from news where uid=? order by id desc limit 40', (uid,))]
    c.execute('update news set seen=1 where uid=?', (uid,))
    return {'rows': rows}


class PromoIn(In):
    code: str = ''


@app.post('/api/promo')
def promo(b: PromoIn):
    with LOCK:
        c = db(); uid = who(c, b); code = b.code.strip().upper(); now = int(time.time())
        p = c.execute('select * from promos where code=?', (code,)).fetchone()
        if not p or (p['expires'] and p['expires'] < now) or (p['max_uses'] and p['used'] >= p['max_uses']): return {'err': 'invalid'}
        if c.execute('select 1 from promo_uses where code=? and uid=?', (code, uid)).fetchone(): return {'err': 'used'}
        s = load(c, uid); s['dice'] += p['dice'] or 0; s['coins'] += p['coins'] or 0; save(c, uid, s)
        c.execute('insert into promo_uses values(?,?,?)', (code, uid, now)); c.execute('update promos set used=used+1 where code=?', (code,))
        return {'res': {'dice': p['dice'] or 0, 'coins': p['coins'] or 0}, **full(c, uid, s)}


class PackIn(In):
    pack: str = ''


@app.post('/api/buy')
def buy(b: PackIn):
    c = db(); uid = who(c, b)
    if uid <= 0: return {'err': 'tg'}
    p = G.PACKS.get(b.pack)
    if not p: raise HTTPException(400, 'pack')
    lg = lang_of(c.execute('select lang from users where id=?', (uid,)).fetchone()['lang'])
    title = (f'{p["dice"]} dice' if p.get('dice') else '3 shields') if lg == 'en' else (f'{p["dice"]} кубиков' if p.get('dice') else '3 щита')
    r = tg('createInvoiceLink', title=title, description='Kingdice', payload=f'p:{b.pack}:{uid}:{secrets.token_hex(4)}', provider_token='', currency='XTR',
           prices=[{'label': title, 'amount': p['stars']}])
    return {'link': r.get('result')}


class LangIn(In):
    lang: str = 'en'


@app.post('/api/lang')
def set_lang(b: LangIn):
    c = db(); uid = who(c, b); c.execute('update users set ui_lang=? where id=?', ('ru' if b.lang == 'ru' else 'en', uid)); return {'ok': 1}


class TutIn(In):
    step: int = 0


@app.post('/api/tut')
def tut(b: TutIn):
    with LOCK:
        c = db(); uid = who(c, b); s = load(c, uid); s['tut'] = max(s['tut'], b.step); save(c, uid, s); return {'ok': 1}


@app.get('/api/ping')
def ping():
    c = db()
    return {'ok': True, 'v': VERSION, 'token': bool(BOT_TOKEN), 'bot': BOT['username'], 'admins': c.execute('select count(*) from admins').fetchone()[0],
            'users': c.execute('select count(*) from users').fetchone()[0]}


def grant_pack(c, uid, pack, stars, charge):
    if c.execute('select 1 from payments where charge=?', (charge,)).fetchone(): return False
    p = G.PACKS.get(pack)
    if not p: return False
    with LOCK:
        s = load(c, uid)
        if p.get('dice'): s['dice'] += p['dice']
        if p.get('shields'):
            room = G.SHIELD_MAX - s['shields']; s['shields'] += min(room, p['shields']); s['dice'] += (p['shields'] - min(room, p['shields'])) * 10
        save(c, uid, s)
    c.execute('insert into payments values(?,?,?,?,?)', (charge, uid, pack, stars, int(time.time())))
    c.execute('update users set stars=stars+? where id=?', (stars, uid))
    return True


# ======================= ADMIN / CRM (Russian) =======================
def adm(c, tok):
    if not tok: raise HTTPException(401, 'login')
    r = c.execute('select uid from sessions where token=? and exp>?', (tok, int(time.time()))).fetchone()
    if not r or not c.execute('select 1 from admins where uid=?', (r['uid'],)).fetchone(): raise HTTPException(401, 'login')
    return r['uid']


def set_cookie(resp, tok):
    resp.set_cookie('kd_adm', tok, max_age=30 * 86400, httponly=True, secure=True, samesite='none', path='/'); return resp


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
def admin_me(kd_adm: str = Cookie(None)):
    c = db(); uid = adm(c, kd_adm); return {'uid': uid, 'name': uinfo(c, uid)['name']}


@app.get('/api/admin/stats')
def admin_stats(kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm); now = int(time.time()); d0 = today(now)
    one = lambda q, *a: c.execute(q, a).fetchone()[0] or 0
    days = [today(now - i * 86400) for i in range(13, -1, -1)]
    reg = {r[0]: r[1] for r in c.execute("select strftime('%Y-%m-%d', created, 'unixepoch'), count(*) from users where created>? and id>0 group by 1", (now - 15 * 86400,))}
    act = {r[0]: (r[1], r[2]) for r in c.execute('select day, count(*), sum(rolls) from daily where day>=? group by day', (days[0],))}
    rev = {r[0]: r[1] for r in c.execute("select strftime('%Y-%m-%d', ts, 'unixepoch'), sum(stars) from payments where ts>? group by 1", (now - 15 * 86400,))}
    return {'users': one('select count(*) from users where id>0'), 'guests': one('select count(*) from users where id<0'),
            'new_today': reg.get(d0, 0), 'dau': act.get(d0, (0, 0))[0], 'rolls_today': act.get(d0, (0, 0))[1] or 0,
            'stars_total': one('select sum(stars) from payments'), 'stars_today': rev.get(d0, 0), 'payers': one('select count(distinct uid) from payments'),
            'bot_users': one('select count(*) from users where bot=1 and blocked=0'), 'friends': one('select count(*) from friends') // 2,
            'wau': one('select count(distinct uid) from daily where day>=?', today(now - 6 * 86400)),
            'chart': [{'d': d[5:], 'new': reg.get(d, 0), 'dau': act.get(d, (0, 0))[0], 'rolls': act.get(d, (0, 0))[1] or 0, 'stars': rev.get(d, 0)} for d in days],
            'cities': [dict(r) for r in c.execute('select city, count(*) n from users where state is not null group by city order by city')]}


@app.get('/api/admin/users')
def admin_users(q: str = '', sort: str = 'seen', page: int = 0, kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm)
    order = {'seen': 'seen desc', 'nw': 'nw desc', 'created': 'created desc', 'stars': 'stars desc', 'coins': 'coins desc'}.get(sort, 'seen desc')
    w, a = '', []
    if q:
        w = 'where name like ? or username like ? or cast(id as text)=?'; a = [f'%{q}%', f'%{q}%', q.lstrip('@')]
        if q.startswith('@'): a[1] = f'%{q[1:]}%'
    rows = c.execute(f'select id,name,username,city,nw,coins,dice,stars,seen,created,banned,bot from users {w} order by {order} limit 50 offset ?', a + [page * 50]).fetchall()
    return {'rows': [dict(r) for r in rows], 'total': c.execute(f'select count(*) from users {w}', a).fetchone()[0]}


@app.get('/api/admin/user/{uid}')
def admin_user(uid: int, kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm)
    u = c.execute('select id,name,username,photo,lang,created,seen,banned,bot,blocked,ref_by,stars,nw from users where id=?', (uid,)).fetchone()
    if not u: raise HTTPException(404)
    s = load(c, uid)
    return {'u': dict(u), 's': G.public_state(s), 'friends': c.execute('select count(*) from friends where a=?', (uid,)).fetchone()[0],
            'news': [dict(r) for r in c.execute('select ts,type,actor_name,amount,result from news where uid=? order by id desc limit 20', (uid,))],
            'pays': [dict(r) for r in c.execute('select pack,stars,ts from payments where uid=? order by ts desc', (uid,))],
            'rolls': c.execute('select sum(rolls) from daily where uid=?', (uid,)).fetchone()[0] or 0}


class GrantIn(BaseModel):
    uid: int
    dice: int = 0
    coins: int = 0
    shields: int = 0


@app.post('/api/admin/grant')
def admin_grant(g: GrantIn, kd_adm: str = Cookie(None)):
    with LOCK:
        c = db(); adm(c, kd_adm); s = load(c, g.uid)
        s['dice'] = max(0, s['dice'] + g.dice); s['coins'] = max(0, s['coins'] + g.coins); s['shields'] = max(0, min(G.SHIELD_MAX, s['shields'] + g.shields))
        save(c, g.uid, s)
        if g.dice > 0 or g.coins > 0:
            c.execute('insert into news(uid,ts,type,amount,result) values(?,?,?,?,?)', (g.uid, int(time.time()), 'grant', g.dice, str(g.coins)))
        return {'ok': 1}


class Flag(BaseModel):
    v: int = 1


@app.post('/api/admin/user/{uid}/ban')
def admin_ban(uid: int, f: Flag, kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm); c.execute('update users set banned=? where id=?', (f.v, uid)); return {'ok': 1}


@app.post('/api/admin/user/{uid}/reset')
def admin_reset(uid: int, kd_adm: str = Cookie(None)):
    with LOCK:
        c = db(); adm(c, kd_adm); save(c, uid, G.new_state()); return {'ok': 1}


class Msg(BaseModel):
    text: str
    uid: int = 0
    button: int = 1


@app.post('/api/admin/message')
def admin_message(m: Msg, kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm)
    kb = {'inline_keyboard': [[{'text': 'Play', 'web_app': {'url': GAME_URL + '?v=' + VERSION}}]]} if m.button else None
    try: tg('sendMessage', chat_id=m.uid, text=m.text, parse_mode='HTML', **({'reply_markup': kb} if kb else {})); return {'ok': 1}
    except Exception as e: return {'ok': 0, 'err': str(e)}


@app.post('/api/admin/broadcast')
def admin_broadcast(m: Msg, kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm)
    ids = [r[0] for r in c.execute('select id from users where bot=1 and blocked=0 and banned=0 and id>0')]
    bid = c.execute('insert into broadcasts(text,created,total,status) values(?,?,?,?)', (m.text, int(time.time()), len(ids), 'run')).lastrowid
    def run():
        cc = db(); sent = failed = 0
        for i in ids:
            try:
                kb = {'inline_keyboard': [[{'text': PLAY[lang_of((cc.execute('select lang from users where id=?', (i,)).fetchone() or {'lang': ''})['lang'])], 'web_app': {'url': GAME_URL + '?v=' + VERSION}}]]}
                tg('sendMessage', chat_id=i, text=m.text, parse_mode='HTML', **({'reply_markup': kb} if m.button else {})); sent += 1
            except Exception as e:
                failed += 1
                if '403' in str(e): cc.execute('update users set blocked=1 where id=?', (i,))
            cc.execute('update broadcasts set sent=?, failed=? where id=?', (sent, failed, bid)); time.sleep(0.05)
        cc.execute('update broadcasts set status=? where id=?', ('done', bid))
    threading.Thread(target=run, daemon=True).start()
    return {'ok': 1, 'total': len(ids)}


@app.get('/api/admin/broadcasts')
def admin_broadcasts(kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm); return {'rows': [dict(r) for r in c.execute('select * from broadcasts order by id desc limit 30')]}


class PromoNew(BaseModel):
    code: str
    dice: int = 0
    coins: int = 0
    max_uses: int = 0
    days: int = 0


@app.get('/api/admin/promos')
def admin_promos(kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm); return {'rows': [dict(r) for r in c.execute('select * from promos order by created desc')]}


@app.post('/api/admin/promos')
def admin_promo_add(p: PromoNew, kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm); now = int(time.time()); code = p.code.strip().upper()
    if not code: raise HTTPException(400, 'code')
    c.execute('insert or replace into promos(code,dice,coins,max_uses,used,expires,created) values(?,?,?,?,0,?,?)', (code, p.dice, p.coins, p.max_uses, now + p.days * 86400 if p.days else 0, now))
    return {'ok': 1}


@app.delete('/api/admin/promos/{code}')
def admin_promo_del(code: str, kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm); c.execute('delete from promos where code=?', (code,)); return {'ok': 1}


@app.get('/api/admin/payments')
def admin_payments(kd_adm: str = Cookie(None)):
    c = db(); adm(c, kd_adm)
    return {'rows': [dict(r) for r in c.execute('select p.*, u.name, u.username from payments p left join users u on u.id=p.uid order by ts desc limit 200')]}


# ======================= Telegram bot =======================
def tg(method, **params):
    req = urllib.request.Request(f'https://api.telegram.org/bot{BOT_TOKEN}/{method}', data=json.dumps(params).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=40) as r: return json.loads(r.read())


def set_avatar(path):
    b = '----kd' + secrets.token_hex(8); data = open(path, 'rb').read()
    body = (f'--{b}\r\nContent-Disposition: form-data; name="photo"\r\n\r\n' + json.dumps({'type': 'static', 'photo': 'attach://av'}) +
            f'\r\n--{b}\r\nContent-Disposition: form-data; name="av"; filename="av.jpg"\r\nContent-Type: image/jpeg\r\n\r\n').encode() + data + f'\r\n--{b}--\r\n'.encode()
    req = urllib.request.Request(f'https://api.telegram.org/bot{BOT_TOKEN}/setMyProfilePhoto', data=body, headers={'Content-Type': f'multipart/form-data; boundary={b}'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r: return json.loads(r.read())
    except Exception as e: return {'ok': False, 'err': str(e)}


RU_CODES = ('ru', 'uk', 'be', 'kk', 'ky', 'uz', 'tg', 'hy', 'az', 'ka')
lang_of = lambda code: 'ru' if (code or '')[:2] in RU_CODES else 'en'
PLAY = {'ru': 'Играть', 'en': 'Play'}
REVENGE = {'ru': 'Отомстить', 'en': 'Take revenge'}
BOT_DESC = {
    'en': ('Kingdice — roll the dice, build a luxury empire and raid your friends, right inside Telegram.\n\n'
           'Every roll moves you around the board: collect coins, crack rival vaults, attack cities and protect yours with shields.\n\n'
           'Build casinos, hotels, banks and marinas\nRaid friends and take revenge\nCollect rare luxury cards\nClimb the global and friends rankings\n\n'
           'No download. Tap Play to start.'),
    'ru': ('Kingdice — бросай кубики, строй роскошную империю и грабь друзей прямо в Telegram.\n\n'
           'Каждый бросок двигает тебя по полю: собирай монеты, вскрывай сейфы соперников, атакуй города и защищай свой щитами.\n\n'
           'Строй казино, отели, банки и марины\nГрабь друзей и мсти обидчикам\nСобирай редкие карты роскоши\nПоднимайся в рейтинге среди всех и друзей\n\n'
           'Без скачивания. Жми «Играть».')}
BOT_SHORT = {'en': 'Roll the dice, build a luxury empire and raid your friends. No download.',
             'ru': 'Бросай кубики, строй империю и грабь друзей. Без скачивания.'}


def start_text(name, lg):
    if lg == 'ru':
        return (f'<b>{name}, твоя империя ждёт.</b>\n\n'
                'Бросай кубики и ходи по полю. Каждая клетка — это монеты, налёт на чужой сейф или атака на город соперника.\n\n'
                '<b>Как играть</b>\n— бросай кубики и собирай монеты\n— строй казино, отели и банки\n— грабь друзей и защищайся щитами\n\n'
                '<b>Позови друзей</b>: каждому из вас по 25 кубиков.')
    return (f'<b>{name}, your empire is waiting.</b>\n\n'
            'Roll the dice and move around the board. Every tile is coins, a raid on a rival vault or an attack on their city.\n\n'
            '<b>How to play</b>\n— roll the dice and collect coins\n— build casinos, hotels and banks\n— raid friends and defend with shields\n\n'
            '<b>Invite friends</b>: you both get 25 dice.')


def menu_admin(uid):
    try: tg('setChatMenuButton', chat_id=uid, menu_button={'type': 'web_app', 'text': 'Админка', 'web_app': {'url': f'{GAME_URL}api/admin/ui'}})
    except Exception as e: print('menu', e, flush=True)


def bot_setup():
    me = tg('getMe').get('result', {}); BOT['username'] = me.get('username', '')
    tg('deleteWebhook')
    tg('setChatMenuButton', menu_button={'type': 'web_app', 'text': 'Play', 'web_app': {'url': GAME_URL + '?v=' + VERSION}})
    tg('setMyCommands', commands=[{'command': 'start', 'description': 'Play Kingdice'}])
    tg('setMyDescription', description=BOT_DESC['en']); tg('setMyShortDescription', short_description=BOT_SHORT['en'])
    for lc in RU_CODES[:3]:
        tg('setMyCommands', commands=[{'command': 'start', 'description': 'Играть в Kingdice'}], language_code=lc)
        tg('setMyDescription', description=BOT_DESC['ru'], language_code=lc); tg('setMyShortDescription', short_description=BOT_SHORT['ru'], language_code=lc)
    try: tg('setMyName', name='Kingdice')
    except Exception as e: print('name', e, flush=True)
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
    c.execute('insert into users(id,name,username,seen,created,bot,lang) values(?,?,?,?,?,1,?) on conflict(id) do update set bot=1, blocked=0', (fr['id'], name, fr.get('username'), now, now, fr.get('language_code')))
    lg = lang_of(fr.get('language_code'))
    sp = m.get('successful_payment')
    if sp:
        try:
            _, pack, uid, _n = sp['invoice_payload'].split(':')
            if grant_pack(c, int(uid), pack, sp['total_amount'], sp['telegram_payment_charge_id']):
                tg('sendMessage', chat_id=cid, text='Payment received, your dice are in the game.' if lg == 'en' else 'Оплата прошла, кубики уже в игре.')
        except Exception as e: print('pay', e, flush=True)
        return
    if txt.startswith('/admin'):
        if not c.execute('select 1 from admins').fetchone(): c.execute('insert into admins values(?)', (fr['id'],))
        if c.execute('select 1 from admins where uid=?', (fr['id'],)).fetchone():
            menu_admin(fr['id'])
            t = secrets.token_urlsafe(24); c.execute('insert into sessions values(?,?,?)', ('L' + t, fr['id'], now + 600))
            tg('sendMessage', chat_id=cid, text='<b>Админ-панель Kingdice</b>\n\nВ Telegram — первая кнопка. Для браузера на компьютере — вторая: ссылка одноразовая, действует 10 минут.',
               parse_mode='HTML', reply_markup={'inline_keyboard': [[{'text': 'Открыть админ-панель', 'web_app': {'url': f'{GAME_URL}api/admin/ui?v={now}'}}],
                                                                    [{'text': 'Ссылка для браузера', 'url': f'{GAME_URL}api/admin/login?t={t}'}]]})
        return
    if not txt.startswith('/start'): return
    arg = txt.split(maxsplit=1)[1] if ' ' in txt else ''
    url = GAME_URL + f'?v={VERSION}' + (f'&ref={arg[4:]}' if arg.startswith('ref_') else '')
    first = fr.get('first_name') or ('Игрок' if lg == 'ru' else 'Player')
    is_adm = c.execute('select 1 from admins where uid=?', (cid,)).fetchone()
    if not is_adm:
        try: tg('setChatMenuButton', chat_id=cid, menu_button={'type': 'web_app', 'text': PLAY[lg], 'web_app': {'url': url}})
        except Exception: pass
    kb = {'inline_keyboard': [[{'text': PLAY[lg], 'web_app': {'url': url}}]] + ([[{'text': 'Админ-панель', 'web_app': {'url': f'{GAME_URL}api/admin/ui'}}]] if is_adm else [])}
    try: tg('sendPhoto', chat_id=cid, photo=f'{GAME_URL}art/banner.jpg?v={VERSION}', caption=start_text(first, lg), parse_mode='HTML', reply_markup=kb)
    except Exception as e:
        print('photo', e, flush=True); tg('sendMessage', chat_id=cid, text=start_text(first, lg), parse_mode='HTML', reply_markup=kb)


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
                        q = up['pre_checkout_query']; ok = q.get('invoice_payload', '').split(':')[1:2] and q['invoice_payload'].split(':')[1] in G.PACKS
                        tg('answerPreCheckoutQuery', pre_checkout_query_id=q['id'], ok=bool(ok), **({} if ok else {'error_message': 'Unknown item'}))
                    elif up.get('message'): on_message(up['message'])
                except Exception as e: print('update', e, flush=True)
        except Exception as e:
            print('bot', e, flush=True); time.sleep(5)


@app.on_event('startup')
def _start():
    db()
    threading.Thread(target=bot_loop, daemon=True).start()
