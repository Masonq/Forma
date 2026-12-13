#!/usr/bin/env python3
"""Grimroll server: player saves, game config, admin API and the Telegram bot in one process.
Standard library only (http.server + sqlite3). Listens on 127.0.0.1:8790, nginx proxies /api/ to it.
Secrets live outside the repo: bot token in /root/.grimroll_tok, signing key in /var/lib/grimroll/secret."""
import hashlib, hmac, json, os, secrets, sqlite3, sys, threading, time, urllib.error, urllib.parse, urllib.request, uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import duel

PORT = 8790
SITE = 'https://demons.89-208-113-147.sslip.io/'
DATA = '/var/lib/grimroll'
TOKEN = open('/root/.grimroll_tok').read().strip()
TG = f'https://api.telegram.org/bot{TOKEN}/'
os.makedirs(DATA, exist_ok=True)
SECRET_F = os.path.join(DATA, 'secret')
if not os.path.exists(SECRET_F):
    open(SECRET_F, 'w').write(secrets.token_hex(32)); os.chmod(SECRET_F, 0o600)
SECRET = open(SECRET_F).read().strip().encode()
DAY = 86400

# ---------------- database ----------------
LOCK = threading.Lock()
DB = sqlite3.connect(os.path.join(DATA, 'game.db'), check_same_thread=False, isolation_level=None)
DB.row_factory = sqlite3.Row
DB.executescript('''
PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT, username TEXT, lang TEXT, created INTEGER, seen INTEGER,
  save TEXT, save_ts INTEGER DEFAULT 0, banned INTEGER DEFAULT 0, chat INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS events(ts INTEGER, uid INTEGER, t TEXT, d TEXT, v INTEGER);
CREATE INDEX IF NOT EXISTS ev_ts ON events(ts);
CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY, v TEXT);
CREATE TABLE IF NOT EXISTS friends(a INTEGER, b INTEGER, ts INTEGER, PRIMARY KEY(a, b));
CREATE TABLE IF NOT EXISTS refs(uid INTEGER PRIMARY KEY, by INTEGER, ts INTEGER);
CREATE TABLE IF NOT EXISTS gifts(src INTEGER, dst INTEGER, day INTEGER, claimed INTEGER DEFAULT 0, PRIMARY KEY(src, dst, day));
CREATE TABLE IF NOT EXISTS rewards(id INTEGER PRIMARY KEY AUTOINCREMENT, uid INTEGER, souls INTEGER, brim INTEGER, note TEXT, ts INTEGER, claimed INTEGER DEFAULT 0);
''')

# ---------------- friends ----------------
GIFT_SOULS = 20                        # a daily gift from one friend
REF_INVITER = (150, 20)                # souls, brimstone for the one who invited
REF_INVITEE = (100, 0)                 # a welcome gift for the new player


def is_user(uid):
    return bool(q('SELECT 1 FROM users WHERE id=?', uid))


def add_referral(uid, by, name):
    """A new player came by a friend's link: both become friends, both get a reward (once per new player)."""
    try:
        by = int(by)
    except Exception:
        return
    if by == uid or not is_user(by) or q('SELECT 1 FROM refs WHERE uid=?', uid):
        return
    now = int(time.time())
    q('INSERT INTO refs(uid,by,ts) VALUES(?,?,?)', uid, by, now)
    q('INSERT OR IGNORE INTO friends(a,b,ts) VALUES(?,?,?)', uid, by, now)
    q('INSERT OR IGNORE INTO friends(a,b,ts) VALUES(?,?,?)', by, uid, now)
    q('INSERT INTO rewards(uid,souls,brim,note,ts) VALUES(?,?,?,?,?)', by, REF_INVITER[0], REF_INVITER[1], f'{name} пришёл по твоему приглашению', now)
    q('INSERT INTO rewards(uid,souls,brim,note,ts) VALUES(?,?,?,?,?)', uid, REF_INVITEE[0], REF_INVITEE[1], 'Подарок за то, что пришёл по приглашению', now)


def ref_of(param):
    p = str(param or '')
    return p[1:] if p.startswith('r') and p[1:].isdigit() else None


def player_card(uid, name, save):
    s = {}
    try:
        s = json.loads(save) if save else {}
    except Exception:
        pass
    stars = sum(v for v in (s.get('stars') or {}).values() if isinstance(v, (int, float)))
    circ = s.get('circ') or {}
    beaten = sum(int((circ.get(k) or {}).get('prog') or 0) for k in circ) if isinstance(circ, dict) else 0
    return {'id': uid, 'name': name, 'xp': int(s.get('xp') or 0), 'wins': int(s.get('wins') or 0), 'stars': int(stars), 'beaten': beaten}


TOP = {'ts': 0, 'list': []}


def top_players():
    """Top 100 hunters by stars (then wins), rebuilt from the saves at most once a minute."""
    if time.time() - TOP['ts'] > 60:
        rows = q('SELECT id, name, save FROM users WHERE banned=0 AND save IS NOT NULL')
        cards = [player_card(r['id'], r['name'], r['save']) for r in rows]
        cards = [c for c in cards if c['wins'] > 0]
        cards.sort(key=lambda c: (-c['stars'], -c['wins'], -c['xp']))
        TOP['list'], TOP['ts'] = cards, time.time()
    return TOP['list']


def friends_of(uid):
    today = int(time.time() // DAY)
    rows = q('SELECT u.id, u.name, u.save FROM friends f JOIN users u ON u.id=f.b WHERE f.a=? AND u.banned=0', uid)
    sent = {r['dst'] for r in q('SELECT dst FROM gifts WHERE src=? AND day=?', uid, today)}
    out = []
    for r in rows:
        c = player_card(r['id'], r['name'], r['save']); c['sent'] = r['id'] in sent; out.append(c)
    gifts = q('SELECT g.src, u.name FROM gifts g JOIN users u ON u.id=g.src WHERE g.dst=? AND g.claimed=0', uid)
    rew = q('SELECT souls, brim, note FROM rewards WHERE uid=? AND claimed=0', uid)
    return {'friends': out, 'gifts': [{'from': g['name']} for g in gifts], 'giftSouls': GIFT_SOULS,
            'rewards': [{'souls': r['souls'], 'brim': r['brim'], 'note': r['note']} for r in rew],
            'bot': kv('bot_name', ''), 'ref': {'inviter': list(REF_INVITER), 'invitee': list(REF_INVITEE)}}


def q(sql, *a):
    with LOCK:
        return DB.execute(sql, a).fetchall()


def kv(k, default=None):
    r = q('SELECT v FROM kv WHERE k=?', k)
    return json.loads(r[0]['v']) if r else default


def kv_set(k, v):
    q('INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v', k, json.dumps(v, ensure_ascii=False))


def touch_user(u, chat=None):
    now = int(time.time()); name = ' '.join(x for x in (u.get('first_name'), u.get('last_name')) if x) or u.get('username') or str(u['id'])
    q('''INSERT INTO users(id,name,username,lang,created,seen,chat) VALUES(?,?,?,?,?,?,?)
         ON CONFLICT(id) DO UPDATE SET name=excluded.name, username=excluded.username, lang=excluded.lang, seen=excluded.seen''',
      u['id'], name, u.get('username') or '', u.get('language_code') or '', now, now, 1 if chat else 0)
    if chat:
        q('UPDATE users SET chat=1 WHERE id=?', u['id'])


duel.init(q)


# ---------------- tokens ----------------
def sign(kind, uid, ttl):
    exp = int(time.time()) + ttl; body = f'{kind}.{uid}.{exp}'
    return body + '.' + hmac.new(SECRET, body.encode(), hashlib.sha256).hexdigest()[:32]


def unsign(tok, kind):
    try:
        k, uid, exp, sig = tok.split('.')
        body = f'{k}.{uid}.{exp}'
        if k != kind or int(exp) < time.time() or not hmac.compare_digest(sig, hmac.new(SECRET, body.encode(), hashlib.sha256).hexdigest()[:32]):
            return None
        return int(uid)
    except Exception:
        return None


def check_init(init):
    """Telegram WebApp initData check (HMAC with the bot token)."""
    p = dict(urllib.parse.parse_qsl(init, keep_blank_values=True)); h = p.pop('hash', '')
    dcs = '\n'.join(f'{k}={p[k]}' for k in sorted(p))
    key = hmac.new(b'WebAppData', TOKEN.encode(), hashlib.sha256).digest()
    if not h or not hmac.compare_digest(hmac.new(key, dcs.encode(), hashlib.sha256).hexdigest(), h):
        return None
    if time.time() - int(p.get('auth_date', 0)) > 7 * DAY:
        return None
    u = json.loads(p.get('user', '{}')) or None
    if u is not None:
        u['_start'] = p.get('start_param', '')
    return u


# ---------------- game config (balance + news) ----------------
def config():
    return {'bal': kv('bal', {}), 'news': kv('news', None), 'bot': kv('bot_name', '')}


# ---------------- telegram ----------------
def tg(method, data=None, files=None):
    if files:
        b = uuid.uuid4().hex; body = b''
        for k, v in (data or {}).items():
            body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
        for k, (fn, blob) in files.items():
            body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{fn}"\r\nContent-Type: image/jpeg\r\n\r\n'.encode() + blob + b'\r\n'
        body += f'--{b}--\r\n'.encode()
        req = urllib.request.Request(TG + method, body, {'Content-Type': f'multipart/form-data; boundary={b}'})
    else:
        req = urllib.request.Request(TG + method, json.dumps(data or {}).encode(), {'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=70) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        try:
            return json.load(e)
        except Exception:
            return {'ok': False, 'description': str(e)}
    except Exception as e:
        return {'ok': False, 'description': str(e)}


DESCRIPTION = ('🎲 Grimroll — тёмная дуэль на костях с демонами ада.\n\n'
               '🔥 Бросай кости прямо пальцем, собирай символы и разыгрывай карты ударов и уловок.\n'
               '👹 Каждый демон ломает правила по-своему — найди к нему ключ.\n'
               '🗝 Открывай сундуки, собирай колоду из редких и легендарных карт, проходи круги ада.\n\n'
               'Жми «Старт» — и в бой!')
SHORT = 'Дуэль на костях с демонами ада: бросай кости, играй карты, открывай сундуки 🎲🔥'
CAPTION = ('<b>Grimroll — Шесть граней Ада</b>\n\n'
           'Демоны заняли свои алтари. Чтобы изгнать их, придётся сыграть с ними в кости.\n\n'
           '🎲 <b>Бросай кости</b> — зажми и встряхни, как настоящие\n'
           '🃏 <b>Разыгрывай карты</b> — удары, щиты и хитрые уловки\n'
           '👹 <b>Ломай правила демонов</b> — у каждого своё проклятие\n'
           '🗝 <b>Открывай сундуки</b> — редкие и легендарные карты\n\n'
           'Круги ада ждут. Первый бой — пара минут 👇')
PLAY = {'inline_keyboard': [[{'text': '🎲 Играть', 'web_app': {'url': SITE}}]]}
DESCRIPTION_EN = ('🎲 Grimroll — a dark dice duel with the demons of hell.\n\n'
                  '🔥 Roll the dice with your finger, collect symbols and play strike and trick cards.\n'
                  '👹 Every demon breaks the rules in its own way — find the key to it.\n'
                  '🗝 Open chests, build a deck of rare and legendary cards, descend through the circles of hell.\n\n'
                  'Press «Start» — and fight!')
SHORT_EN = 'A dice duel with the demons of hell: roll, play cards, open chests 🎲🔥'
CAPTION_EN = ('<b>Grimroll — Six Faces of Hell</b>\n\n'
              'The demons have taken their altars. To banish them, you will have to play dice with them.\n\n'
              '🎲 <b>Roll the dice</b> — hold and shake them like real ones\n'
              '🃏 <b>Play cards</b> — strikes, shields and cunning tricks\n'
              '👹 <b>Break the demons\' rules</b> — each has a curse of its own\n'
              '🗝 <b>Open chests</b> — rare and legendary cards\n'
              '⚔️ <b>Duel other hunters</b> — leagues and trophies\n\n'
              'The circles of hell are waiting. The first fight takes a couple of minutes 👇')
PLAY_EN = {'inline_keyboard': [[{'text': '🎲 Play', 'web_app': {'url': SITE}}]]}
RU_LANGS = ('ru', 'uk', 'be', 'kk')
SETUP_V = 4


def bot_setup():
    if kv('bot_setup', 0) == SETUP_V:
        return
    log = [('description', tg('setMyDescription', {'description': DESCRIPTION_EN})),
           ('short', tg('setMyShortDescription', {'short_description': SHORT_EN})),
           ('description_ru', tg('setMyDescription', {'description': DESCRIPTION, 'language_code': 'ru'})),
           ('short_ru', tg('setMyShortDescription', {'short_description': SHORT, 'language_code': 'ru'})),
           ('commands_en', tg('setMyCommands', {'commands': [{'command': 'start', 'description': 'Start the game'}, {'command': 'play', 'description': 'Open Grimroll'}]})),
           ('commands', tg('setMyCommands', {'commands': [{'command': 'start', 'description': 'Начать игру'}, {'command': 'play', 'description': 'Открыть Grimroll'}], 'language_code': 'ru'})),
           ('menu', tg('setChatMenuButton', {'menu_button': {'type': 'web_app', 'text': '🎲 Grimroll', 'web_app': {'url': SITE}}}))]
    try:
        img = open('/opt/demons/assets/bot_avatar.jpg', 'rb').read()
        log.append(('photo', tg('setMyProfilePhoto', {'photo': json.dumps({'type': 'static', 'photo': 'attach://avatar'})}, {'avatar': ('avatar.jpg', img)})))
    except Exception as e:
        log.append(('photo', {'ok': False, 'description': str(e)}))
    for k, r in log:
        print('bot', k, r.get('ok'), r.get('description', ''), flush=True)
    if all(r.get('ok') for _, r in log):
        kv_set('bot_setup', SETUP_V)


def welcome(chat, lang=''):
    ru = (lang or '').lower().startswith(RU_LANGS)
    cap, play = (CAPTION, PLAY) if ru else (CAPTION_EN, PLAY_EN)
    r = tg('sendPhoto', {'chat_id': chat, 'photo': SITE + 'assets/bot_banner.jpg', 'caption': cap, 'parse_mode': 'HTML', 'reply_markup': play})
    if not r.get('ok'):
        tg('sendMessage', {'chat_id': chat, 'text': cap, 'parse_mode': 'HTML', 'reply_markup': play})


def admin_link(uid):
    return SITE + 'admin/#t=' + sign('adm', uid, 30 * DAY)


def bot_loop():
    bot_setup()
    me = tg('getMe')
    if me.get('ok'):
        kv_set('bot_name', me['result'].get('username', ''))
    off = 0
    while True:
        r = tg('getUpdates', {'offset': off, 'timeout': 50, 'allowed_updates': ['message']})
        if not r.get('ok'):
            time.sleep(5); continue
        for u in r['result']:
            off = u['update_id'] + 1
            m = u.get('message') or {}; fr = m.get('from') or {}; chat = m.get('chat') or {}
            if chat.get('type') != 'private' or not fr.get('id'):
                continue
            t = (m.get('text') or '').strip()
            new = not is_user(fr['id'])
            touch_user(fr, chat=True)
            if new and t.startswith('/start') and len(t.split()) > 1 and ref_of(t.split()[1]):
                add_referral(fr['id'], ref_of(t.split()[1]), fr.get('first_name') or 'Новый охотник')
            if t.startswith('/admin'):
                owner = kv('admin')
                if owner is None:
                    kv_set('admin', fr['id']); owner = fr['id']
                if owner == fr['id']:
                    tg('sendMessage', {'chat_id': chat['id'], 'text': '🔐 Админка Grimroll. Ссылка действует 30 дней, никому её не пересылай.',
                                       'reply_markup': {'inline_keyboard': [[{'text': 'Открыть админку', 'url': admin_link(fr['id'])}]]}})
                continue
            if t.startswith('/start') or t.startswith('/play') or t.lower() in ('играть', 'старт', 'play', 'start'):
                welcome(chat['id'], fr.get('language_code', ''))


BROADCAST = {'running': False, 'sent': 0, 'failed': 0, 'total': 0}


def broadcast(text, photo):
    ids = [r['id'] for r in q('SELECT id FROM users WHERE chat=1 AND banned=0')]
    BROADCAST.update(running=True, sent=0, failed=0, total=len(ids))
    for i in ids:
        if photo:
            r = tg('sendPhoto', {'chat_id': i, 'photo': photo, 'caption': text, 'parse_mode': 'HTML', 'reply_markup': PLAY})
        else:
            r = tg('sendMessage', {'chat_id': i, 'text': text, 'parse_mode': 'HTML', 'reply_markup': PLAY})
        if r.get('ok'):
            BROADCAST['sent'] += 1
        else:
            BROADCAST['failed'] += 1
            if 'blocked' in (r.get('description') or '') or 'deactivated' in (r.get('description') or ''):
                q('UPDATE users SET chat=0 WHERE id=?', i)
        time.sleep(0.05)
    BROADCAST['running'] = False


# ---------------- admin helpers ----------------
def stats():
    now = int(time.time()); day0 = now - now % DAY
    one = lambda sql, *a: q(sql, *a)[0][0] or 0
    out = {
        'users': one('SELECT COUNT(*) FROM users'),
        'bot': one('SELECT COUNT(*) FROM users WHERE chat=1'),
        'new_today': one('SELECT COUNT(*) FROM users WHERE created>=?', day0),
        'active_today': one('SELECT COUNT(*) FROM users WHERE seen>=?', day0),
        'active_7d': one('SELECT COUNT(*) FROM users WHERE seen>=?', now - 7 * DAY),
        'battles_today': one("SELECT COUNT(*) FROM events WHERE ts>=? AND t IN ('win','lose')", day0),
        'wins_today': one("SELECT COUNT(*) FROM events WHERE ts>=? AND t='win'", day0),
    }
    out['demons'] = [dict(r) for r in q("""SELECT d, SUM(t='win') w, SUM(t='lose') l FROM events WHERE ts>=? AND t IN ('win','lose')
                                            GROUP BY d ORDER BY l DESC""", now - 7 * DAY)]
    out['days'] = [dict(r) for r in q("""SELECT (ts/86400)*86400 day, COUNT(DISTINCT uid) u, SUM(t IN ('win','lose')) b FROM events
                                          WHERE ts>=? GROUP BY day ORDER BY day""", day0 - 13 * DAY)]
    return out


def edit_save(uid, fn):
    r = q('SELECT save FROM users WHERE id=?', uid)
    if not r:
        return None
    s = json.loads(r[0]['save'] or '{}')
    fn(s)
    s['_ts'] = int(time.time() * 1000)
    q('UPDATE users SET save=?, save_ts=? WHERE id=?', json.dumps(s, ensure_ascii=False), s['_ts'], uid)
    return s


# ---------------- http ----------------
class H(BaseHTTPRequestHandler):
    server_version = 'grimroll'

    def log_message(self, *a):
        pass

    def send(self, code, obj):
        b = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(code); self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Cache-Control', 'no-store'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)

    def body(self):
        n = int(self.headers.get('Content-Length') or 0)
        if n > 2_000_000:
            return {}
        try:
            return json.loads(self.rfile.read(n) or b'{}')
        except Exception:
            return {}

    def bearer(self, kind):
        a = self.headers.get('Authorization', '')
        return unsign(a[7:], kind) if a.startswith('Bearer ') else None

    def do_GET(self):
        self.route('GET')

    def do_POST(self):
        self.route('POST')

    def do_PUT(self):
        self.route('PUT')

    def route(self, m):
        try:
            u = urllib.parse.urlparse(self.path); p = u.path.rstrip('/'); qs = dict(urllib.parse.parse_qsl(u.query))
            if not p.startswith('/api'):
                return self.send(404, {'error': 'not found'})
            p = p[4:]
            if p == '/config' and m == 'GET':
                return self.send(200, config())
            if p == '/auth' and m == 'POST':
                user = check_init(self.body().get('init', ''))
                if not user:
                    return self.send(401, {'error': 'bad init'})
                new = not is_user(user['id'])
                touch_user(user)
                if new and ref_of(user.get('_start')):
                    add_referral(user['id'], ref_of(user.get('_start')), user.get('first_name') or 'Новый охотник')
                return self.send(200, {'token': sign('usr', user['id'], 30 * DAY)})
            if p.startswith('/admin'):
                return self.admin(m, p[6:], qs)
            uid = self.bearer('usr')
            if not uid:
                return self.send(401, {'error': 'auth'})
            q('UPDATE users SET seen=? WHERE id=?', int(time.time()), uid)
            row = q('SELECT save, save_ts, banned FROM users WHERE id=?', uid)
            if not row:
                return self.send(401, {'error': 'auth'})
            row = row[0]
            if p == '/me' and m == 'GET':
                return self.send(200, {'save': json.loads(row['save']) if row['save'] else None, 'banned': bool(row['banned']), 'config': config()})
            if row['banned']:
                return self.send(403, {'error': 'banned'})
            if p == '/save' and m == 'PUT':
                b = self.body(); s = b.get('save'); ts = int((s or {}).get('_ts') or 0)
                if not isinstance(s, dict):
                    return self.send(400, {'error': 'save'})
                if ts < (row['save_ts'] or 0):
                    return self.send(409, {'save': json.loads(row['save'])})
                q('UPDATE users SET save=?, save_ts=? WHERE id=?', json.dumps(s, ensure_ascii=False), ts, uid)
                return self.send(200, {'ok': True})
            if p == '/friends' and m == 'GET':
                me = q('SELECT name, save FROM users WHERE id=?', uid)[0]
                d = friends_of(uid); d['me'] = player_card(uid, me['name'], me['save']); return self.send(200, d)
            if p == '/friends/top' and m == 'GET':
                lst = top_players(); pos = next((i + 1 for i, c in enumerate(lst) if c['id'] == uid), None)
                me = q('SELECT name, save FROM users WHERE id=?', uid)[0]
                return self.send(200, {'top': lst[:100], 'me': player_card(uid, me['name'], me['save']), 'pos': pos, 'total': len(lst)})
            if p == '/friends/gift' and m == 'POST':
                to = int(self.body().get('to') or 0)
                if not q('SELECT 1 FROM friends WHERE a=? AND b=?', uid, to):
                    return self.send(400, {'error': 'friend'})
                q('INSERT OR IGNORE INTO gifts(src,dst,day) VALUES(?,?,?)', uid, to, int(time.time() // DAY))
                return self.send(200, {'ok': True})
            if p == '/friends/claim' and m == 'POST':
                with LOCK:
                    g = DB.execute('SELECT COUNT(*) n FROM gifts WHERE dst=? AND claimed=0', (uid,)).fetchone()['n']
                    r = DB.execute('SELECT COALESCE(SUM(souls),0) s, COALESCE(SUM(brim),0) b FROM rewards WHERE uid=? AND claimed=0', (uid,)).fetchone()
                    DB.execute('UPDATE gifts SET claimed=1 WHERE dst=? AND claimed=0', (uid,)); DB.execute('UPDATE rewards SET claimed=1 WHERE uid=? AND claimed=0', (uid,))
                return self.send(200, {'souls': g * GIFT_SOULS + r['s'], 'brim': r['b']})
            if p.startswith('/duel'):
                return self.duel(m, p[5:], uid, row)
            if p == '/event' and m == 'POST':
                b = self.body()
                if b.get('t') in ('win', 'lose', 'chest', 'start'):
                    q('INSERT INTO events(ts,uid,t,d,v) VALUES(?,?,?,?,?)', int(time.time()), uid, b['t'], str(b.get('d') or '')[:32], int(b.get('v') or 0))
                return self.send(200, {'ok': True})
            return self.send(404, {'error': 'not found'})
        except Exception as e:
            print('error', self.path, repr(e), flush=True)
            return self.send(500, {'error': 'server'})

    def duel(self, m, p, uid, row):
        if p in ('', '/') and m == 'GET':
            return self.send(200, {'me': duel.profile(uid), 'state': duel.state(uid)})
        if p == '/state' and m == 'GET':
            return self.send(200, duel.state(uid))
        if p == '/top' and m == 'GET':
            return self.send(200, {'top': duel.top(), 'me': duel.profile(uid)})
        b = self.body() if m == 'POST' else {}
        if p == '/queue' and m == 'POST':
            save = json.loads(row['save']) if row['save'] else {}
            name = q('SELECT name FROM users WHERE id=?', uid)[0]['name']
            hp = max(50, min(int(b.get('hp') or 50), 50 + 2 * 200)); lvl = max(1, min(int(b.get('lvl') or 1), 200))
            ul = (q('SELECT lang FROM users WHERE id=?', uid)[0]['lang'] or '').lower()
            duel.queue(uid, name, duel.profile(uid)['rating'], lvl, hp, duel.clean_deck(b.get('deck'), save), 'ru' if ul.startswith(RU_LANGS) else 'en')
            return self.send(200, duel.state(uid))
        if p == '/cancel' and m == 'POST':
            duel.cancel(uid); return self.send(200, {'ok': True})
        if p == '/play' and m == 'POST':
            return self.send(200, {'ok': duel.play(uid, int(b.get('round') or 0), [str(x) for x in (b.get('cards') or [])], [str(x) for x in (b.get('dice') or [])])})
        if p == '/leave' and m == 'POST':
            duel.leave(uid); return self.send(200, {'ok': True})
        if p == '/claim' and m == 'POST':
            return self.send(200, duel.claim(uid) or {'souls': 0, 'chest': None})
        return self.send(404, {'error': 'not found'})

    def admin(self, m, p, qs):
        uid = self.bearer('adm')
        if not uid or uid != kv('admin'):
            return self.send(401, {'error': 'auth'})
        if p == '/stats':
            return self.send(200, stats())
        if p == '/players':
            s = qs.get('q', '').strip(); page = max(0, int(qs.get('page', 0)))
            where, args = '', []
            if s:
                where = 'WHERE CAST(id AS TEXT) LIKE ? OR name LIKE ? OR username LIKE ?'; args = [f'%{s}%'] * 3
            total = q(f'SELECT COUNT(*) FROM users {where}', *args)[0][0]
            rows = q(f'SELECT id,name,username,created,seen,banned,chat,save FROM users {where} ORDER BY seen DESC LIMIT 50 OFFSET ?', *args, page * 50)
            out = []
            for r in rows:
                s2 = json.loads(r['save'] or '{}')
                out.append({'id': r['id'], 'name': r['name'], 'username': r['username'], 'created': r['created'], 'seen': r['seen'], 'banned': r['banned'], 'chat': r['chat'],
                            'souls': s2.get('souls', 0), 'brim': s2.get('brim', 0), 'wins': s2.get('wins', 0), 'xp': s2.get('xp', 0)})
            return self.send(200, {'total': total, 'rows': out})
        if p.startswith('/player/'):
            parts = p.split('/'); pid = int(parts[2]); act = parts[3] if len(parts) > 3 else ''
            if m == 'GET' and not act:
                r = q('SELECT * FROM users WHERE id=?', pid)
                if not r:
                    return self.send(404, {'error': 'no player'})
                d = dict(r[0]); d['save'] = json.loads(d['save'] or 'null')
                d['events'] = [dict(e) for e in q('SELECT ts,t,d,v FROM events WHERE uid=? ORDER BY ts DESC LIMIT 30', pid)]
                return self.send(200, d)
            b = self.body()
            if act == 'grant':
                def g(s):
                    for k in ('souls', 'brim', 'keys'):
                        s[k] = max(0, int(s.get(k, 0)) + int(b.get(k) or 0))
                    t = b.get('chest')
                    if t:
                        ch = s.get('chests') or [None] * 4
                        if None in ch:
                            ch[ch.index(None)] = {'t': t, 'u': 1}
                        s['chests'] = ch
                s = edit_save(pid, g)
                return self.send(200 if s is not None else 404, {'save': s})
            if act == 'reset':
                q('UPDATE users SET save=NULL, save_ts=? WHERE id=?', int(time.time() * 1000), pid)
                return self.send(200, {'ok': True})
            if act == 'ban':
                q('UPDATE users SET banned=? WHERE id=?', 1 if b.get('on') else 0, pid)
                return self.send(200, {'ok': True})
        if p == '/config':
            if m == 'GET':
                return self.send(200, config())
            b = self.body()
            if 'bal' in b:
                kv_set('bal', b['bal'] or {})
            if 'news' in b:
                n = b['news']
                if n and n.get('text'):
                    old = kv('news', None) or {}
                    n = {'v': (old.get('v') or 0) + (1 if n.get('text') != old.get('text') or n.get('title') != old.get('title') else 0), 'title': n.get('title', ''), 'text': n['text']}
                    kv_set('news', n)
                else:
                    kv_set('news', None)
            return self.send(200, config())
        if p == '/broadcast':
            if m == 'GET':
                return self.send(200, BROADCAST)
            b = self.body()
            if BROADCAST['running']:
                return self.send(409, BROADCAST)
            if not (b.get('text') or '').strip():
                return self.send(400, {'error': 'text'})
            threading.Thread(target=broadcast, args=(b['text'], b.get('photo') or ''), daemon=True).start()
            time.sleep(0.2)
            return self.send(200, BROADCAST)
        return self.send(404, {'error': 'not found'})


def watch_self():
    """Exit when this file changes (the repo is pulled by cron); systemd starts the new version."""
    d = os.path.dirname(os.path.abspath(__file__)); fs = [os.path.join(d, x) for x in ('grimroll.py', 'duel.py', 'cards.json')]
    mt = lambda: [os.path.getmtime(f) if os.path.exists(f) else 0 for f in fs]; m0 = mt()
    while True:
        time.sleep(30)
        try:
            if mt() != m0:
                print('code changed, restarting', flush=True); os._exit(0)
        except OSError:
            pass


if __name__ == '__main__':
    threading.Thread(target=bot_loop, daemon=True).start()
    threading.Thread(target=watch_self, daemon=True).start()
    print('grimroll on', PORT, flush=True)
    ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
