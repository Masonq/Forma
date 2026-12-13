"""Duels (PvP): matchmaking queue, rounds resolved on the server, trophies and leagues.
Both hunters roll and pick cards at the same time; when both are ready (or time is up) the round is resolved here:
shields first, then weakening of the other's blows, then strikes (pierce goes through shields), heals, the soul cup.
If nobody fits in the queue for a while, a hunter played by the server is found instead."""
import json, os, random, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = json.load(open(os.path.join(HERE, 'cards.json')))
CARDS, FACES = DATA['cards'], DATA['faces']
MILL_MAX, MILL_DMG, FIRST_BLOOD = DATA['mill'], DATA['millDmg'], DATA['fb']
ROUND_S = 35            # seconds for one round
ROUNDS_MAX = 12         # then the one with more health left (in %) wins
BOT_AFTER = (9, 17)     # seconds in the queue before the server finds a hunter of its own
HP_MUL = 2.5         # a duel is longer than one blow: both hunters have ×2.5 health
GONE_S = 40             # no requests for this long during a duel — the duel is lost
LEAGUES = [(0, 'Бронза'), (400, 'Серебро'), (800, 'Золото'), (1300, 'Адское пламя'), (1900, 'Князь ада')]
DAY_CHEST = 5           # wins in a day for the duel chest
NAMES = ['Ворон', 'Mrak', 'Тёмный_Лис', 'Сербский_Волк', 'Asmodey_93', 'Лилит', 'Kostolom', 'Инквизитор', 'Охотница', 'Dark_Monk', 'Пепел', 'Nikola_BG',
         'Святой_Отец', 'Ведьмак', 'Стрига', 'Мара', 'Gravedigger', 'Чёрный_Пёс', 'Бес_в_ребре', 'Карающий', 'Severin', 'Иней', 'Morana', 'Кровавый_Барон',
         'Psalm23', 'Кистень', 'Ловчий', 'Zmaj', 'Отшельница', 'Полночь', 'Dragan', 'Свеча', 'Хромой_Пёс', 'Vuk_NS', 'Тень', 'Grešnik']
NAMES_EN = ['Raven', 'Mrak', 'DarkFox', 'Asmodey_93', 'Lilith', 'Inquisitor', 'Huntress', 'Dark_Monk', 'Ash', 'Nikola_BG', 'Witcher', 'Striga', 'Mara', 'Gravedigger',
            'BlackDog', 'Severin', 'Frost', 'Morana', 'BloodBaron', 'Psalm23', 'Flail', 'Hunter_K', 'Zmaj', 'Hermit', 'Midnight', 'Dragan', 'Candle', 'Vuk_NS', 'Shade', 'Sinner']
FOES = ['foe_a', 'foe_b', 'foe_c', 'foe_d']

LOCK = threading.RLock()
QUEUE = {}      # uid -> {ts, rating, deck, hp, name, lvl, bot_at}
MATCH = {}      # mid -> match
BY_USER = {}    # uid -> mid
_q = None


def init(q):
    global _q
    _q = q
    q('CREATE TABLE IF NOT EXISTS duel(uid INTEGER PRIMARY KEY, rating INTEGER DEFAULT 0, wins INTEGER DEFAULT 0, losses INTEGER DEFAULT 0, day INTEGER DEFAULT 0, dwins INTEGER DEFAULT 0, chest_day INTEGER DEFAULT 0)')
    threading.Thread(target=_ticker, daemon=True).start()


def league(r):
    i = max(k for k, (lo, _) in enumerate(LEAGUES) if r >= lo)
    nxt = LEAGUES[i + 1][0] if i + 1 < len(LEAGUES) else None
    return {'i': i, 'name': LEAGUES[i][1], 'lo': LEAGUES[i][0], 'next': nxt}


def profile(uid):
    r = _q('SELECT rating, wins, losses, day, dwins, chest_day FROM duel WHERE uid=?', uid)
    if not r:
        _q('INSERT OR IGNORE INTO duel(uid) VALUES(?)', uid); r = _q('SELECT rating, wins, losses, day, dwins, chest_day FROM duel WHERE uid=?', uid)
    r = dict(r[0]); today = int(time.time() // 86400)
    if r['day'] != today:
        r['dwins'] = 0
    return {'rating': r['rating'], 'wins': r['wins'], 'losses': r['losses'], 'dwins': r['dwins'], 'chest': DAY_CHEST, 'league': league(r['rating']), 'leagues': [{'lo': lo, 'name': n} for lo, n in LEAGUES]}


def top(limit=50):
    rows = _q('SELECT d.uid, d.rating, d.wins, u.name FROM duel d JOIN users u ON u.id=d.uid WHERE u.banned=0 AND (d.wins+d.losses)>0 ORDER BY d.rating DESC, d.wins DESC LIMIT ?', limit)
    return [{'id': r['uid'], 'name': r['name'], 'rating': r['rating'], 'wins': r['wins'], 'league': league(r['rating'])['i']} for r in rows]


# ---------------- cards ----------------
def stat(cid, lv, k):
    c = CARDS[cid]; return (c.get(k) or 0) + ((c.get('up') or {}).get(k) or 0) * (lv - 1)


def clean_deck(deck, save):
    """The deck a hunter brings: only cards he owns, at most the level he has, at most 6."""
    own = (save or {}).get('cards') or {}; out = []
    for x in (deck or [])[:6]:
        cid = str((x or {}).get('id', ''))
        if cid in CARDS and cid in own and cid not in [o['id'] for o in out]:
            out.append({'id': cid, 'lv': max(1, min(int(x.get('lv') or 1), int((own.get(cid) or {}).get('lv') or 1), 5))})
    return out or [{'id': 'slash', 'lv': 1}]


def can_pay(cards, dice):
    need = {}
    for cid in cards:
        for s, n in CARDS[cid]['req'].items():
            need[s] = need.get(s, 0) + n
    have = {}
    for d in dice:
        have[d] = have.get(d, 0) + 1
    return all(have.get(s, 0) >= n for s, n in need.items())


# ---------------- the server's own hunter ----------------
def bot_deck(rating, lvl, like):
    """Cards of a hunter of about the same strength: rarer cards as the rating grows, levels close to the player's."""
    pool = {r: [k for k, c in CARDS.items() if c['rar'] == r] for r in ('common', 'rare', 'epic', 'legend')}
    w = [6, 3 + rating / 300, 1 + rating / 400, rating / 900]
    avg = sum(x['lv'] for x in like) / max(1, len(like))
    deck = []
    while len(deck) < 6:
        r = random.choices(['common', 'rare', 'epic', 'legend'], w)[0]
        cid = random.choice(pool[r])
        if cid not in [d['id'] for d in deck]:
            deck.append({'id': cid, 'lv': max(1, min(5, round(avg + random.uniform(-0.8, 0.8))))})
    return deck


def value(cid, lv):
    return stat(cid, lv, 'dmg') * (1.15 if CARDS[cid]['pierce'] else 1) + 0.8 * stat(cid, lv, 'block') + 0.9 * stat(cid, lv, 'heal') + 1.1 * stat(cid, lv, 'weaken') + 0.7 * stat(cid, lv, 'next')


def best_set(deck, dice):
    """The most valuable set of cards these dice pay for (small decks: all subsets)."""
    best, bv = [], 0
    n = len(deck)
    for m in range(1, 1 << n):
        ids = [deck[i] for i in range(n) if m & (1 << i)]
        if sum(sum(CARDS[x['id']]['req'].values()) for x in ids) > 5:
            continue
        if not can_pay([x['id'] for x in ids], dice):
            continue
        v = sum(value(x['id'], x['lv']) for x in ids)
        if v > bv:
            bv, best = v, ids
    # strikes after «next» cards, shields first
    best.sort(key=lambda x: (0 if stat(x['id'], x['lv'], 'next') else 1, stat(x['id'], x['lv'], 'dmg')))
    return [x['id'] for x in best], bv


def bot_turn(deck):
    dice = [random.choice(FACES) for _ in range(5)]
    for _ in range(2):
        ids, v = best_set(deck, dice)
        # aim: the most valuable single card not yet paid — keep the dice it needs, re-roll the rest
        target = max(deck, key=lambda x: value(x['id'], x['lv']) * (0.6 + random.random() * 0.5))
        need = dict(CARDS[target['id']]['req']); keep = []
        for d in dice:
            if need.get(d, 0) > 0:
                need[d] -= 1; keep.append(d)
        if v >= value(target['id'], target['lv']) and random.random() < 0.7:
            break
        dice = keep + [random.choice(FACES) for _ in range(5 - len(keep))]
    return best_set(deck, dice)[0]


# ---------------- matches ----------------
def _side(uid, name, rating, lvl, hp, deck, bot=False, foe=None):
    hp = round(hp * HP_MUL)
    return {'uid': uid, 'name': name, 'rating': rating, 'lvl': lvl, 'hp': hp, 'max': hp, 'deck': deck, 'bot': bot, 'foe': foe or random.choice(FOES),
            'ready': False, 'plays': [], 'pend': [], 'mill': 0, 'next': 0, 'struck': False, 'seen': time.time(), 'ready_at': 0}


def _new_match(a, b):
    mid = '%x' % random.getrandbits(48)
    m = {'id': mid, 'p': [a, b], 'round': 1, 'deadline': time.time() + ROUND_S + 4, 'log': [], 'over': False, 'winner': None, 'res': {}}
    MATCH[mid] = m
    for s in m['p']:
        if not s['bot']:
            BY_USER[s['uid']] = mid
    _bot_plan(m)
    return m


def _bot_plan(m):
    for s in m['p']:
        if s['bot']:
            s['ready_at'] = time.time() + random.uniform(5, 19)


def queue(uid, name, rating, lvl, hp, deck, lang='ru'):
    with LOCK:
        if uid in BY_USER and BY_USER[uid] in MATCH and not MATCH[BY_USER[uid]]['over']:
            return
        QUEUE[uid] = {'ts': time.time(), 'rating': rating, 'deck': deck, 'hp': hp, 'name': name, 'lvl': lvl, 'lang': lang, 'bot_at': time.time() + random.uniform(*BOT_AFTER)}
        _matchmake()


def cancel(uid):
    with LOCK:
        QUEUE.pop(uid, None)


def _matchmake():
    now = time.time(); ids = sorted(QUEUE, key=lambda u: QUEUE[u]['ts'])
    for i, a in enumerate(ids):
        if a not in QUEUE:
            continue
        qa = QUEUE[a]
        for b in ids[i + 1:]:
            if b not in QUEUE:
                continue
            qb = QUEUE[b]; window = 150 + 15 * (now - min(qa['ts'], qb['ts']))
            if abs(qa['rating'] - qb['rating']) <= window:
                QUEUE.pop(a); QUEUE.pop(b)
                _new_match(_side(a, qa['name'], qa['rating'], qa['lvl'], qa['hp'], qa['deck']), _side(b, qb['name'], qb['rating'], qb['lvl'], qb['hp'], qb['deck']))
                break
    for a in list(QUEUE):
        qa = QUEUE[a]
        if now >= qa['bot_at']:
            QUEUE.pop(a)
            r = max(0, qa['rating'] + random.randint(-40, 40)); lvl = max(1, qa['lvl'] + random.randint(-2, 2))
            bot = _side(-random.randint(1, 10 ** 9), random.choice(NAMES if qa.get('lang') == 'ru' else NAMES_EN), r, lvl, max(50, qa['hp'] + random.choice([-4, -2, 0, 2, 4])), bot_deck(r, lvl, qa['deck']), bot=True)
            _new_match(_side(a, qa['name'], qa['rating'], qa['lvl'], qa['hp'], qa['deck']), bot)


def _strikes(s, foe_weak):
    """Blows of one side this round, in order: (damage, pierce)."""
    out = []; nxt = s['next']; s['next'] = 0
    for cid, lv in s['plays']:
        if stat(cid, lv, 'dmg'):
            d = stat(cid, lv, 'dmg') + nxt; nxt = 0
            if not s['struck']:
                d += FIRST_BLOOD; s['struck'] = True
            out.append([max(0, d - foe_weak), CARDS[cid]['pierce'], cid])
        if stat(cid, lv, 'next'):
            nxt += stat(cid, lv, 'next')
    s['next'] = nxt
    return out


def _resolve(m):
    a, b = m['p']; lv = lambda s: {x['id']: x['lv'] for x in s['deck']}
    for s in (a, b):
        L = lv(s); s['plays'] = [(c, L[c]) for c in s.get('pend', []) if c in L]
    rep = {}
    tot = {}
    for s in (a, b):
        tot[id(s)] = {'block': sum(stat(c, l, 'block') for c, l in s['plays']), 'heal': sum(stat(c, l, 'heal') for c, l in s['plays']),
                      'weak': sum(stat(c, l, 'weaken') for c, l in s['plays']), 'dice': sum(sum(CARDS[c]['req'].values()) for c, l in s['plays'])}
    for s, o in ((a, b), (b, a)):
        st = _strikes(s, tot[id(o)]['weak'])
        s['mill'] += tot[id(s)]['dice']; soul = 0
        while s['mill'] >= MILL_MAX:
            s['mill'] -= MILL_MAX; soul += 1
        rep[id(s)] = {'cards': [c for c, l in s['plays']], 'hits': st, 'soul': soul}
    out = {}
    for s, o in ((a, b), (b, a)):
        blk = tot[id(s)]['block']; taken = 0; hits = []
        for d, pierce, cid in rep[id(o)]['hits']:
            ab = 0 if pierce else min(blk, d); blk -= ab; taken += d - ab; hits.append({'d': d, 'abs': ab, 'card': cid})
        for _ in range(rep[id(o)]['soul']):
            taken += MILL_DMG; hits.append({'d': MILL_DMG, 'abs': 0, 'card': 'soul'})
        heal = min(tot[id(s)]['heal'], s['max'] - s['hp'])
        s['hp'] = s['hp'] + heal - taken
        out[s['uid']] = {'cards': rep[id(s)]['cards'], 'block': tot[id(s)]['block'], 'weak': tot[id(s)]['weak'], 'heal': heal, 'taken': hits, 'hp': s['hp'], 'mill': s['mill']}
    m['log'].append({'round': m['round'], 'res': out})
    for s in (a, b):
        s['ready'] = False; s['pend'] = []; s['plays'] = []
    if a['hp'] <= 0 or b['hp'] <= 0 or m['round'] >= ROUNDS_MAX:
        pa, pb = a['hp'] / a['max'], b['hp'] / b['max']
        _end(m, a if pa > pb else b if pb > pa else None)
    else:
        m['round'] += 1; m['deadline'] = time.time() + ROUND_S + 5; _bot_plan(m)


def _end(m, winner, why='hp'):
    m['over'] = True; m['winner'] = winner['uid'] if winner else 0; m['why'] = why
    a, b = m['p']; today = int(time.time() // 86400)
    for s, o in ((a, b), (b, a)):
        if s['bot']:
            continue
        won = winner is s; draw = winner is None
        r0 = s['rating']
        if draw:
            dr = 0
        elif won:
            dr = max(15, min(45, round(30 + (o['rating'] - r0) / 20)))
        else:
            dr = -max(8, min(30, round(20 + (r0 - o['rating']) / 25)))
        _q('INSERT OR IGNORE INTO duel(uid) VALUES(?)', s['uid'])
        p = _q('SELECT day, dwins, chest_day FROM duel WHERE uid=?', s['uid'])
        dwins = (p[0]['dwins'] if p and p[0]['day'] == today else 0) + (1 if won else 0)
        chest = won and dwins >= DAY_CHEST and (not p or p[0]['chest_day'] != today)
        lg = league(max(0, r0 + dr))
        souls = (25 + 8 * lg['i']) if won else 6 if not draw else 12
        _q('UPDATE duel SET rating=?, wins=wins+?, losses=losses+?, day=?, dwins=?, chest_day=CASE WHEN ? THEN ? ELSE chest_day END WHERE uid=?',
           max(0, r0 + dr), 1 if won else 0, 0 if (won or draw) else 1, today, dwins, 1 if chest else 0, today, s['uid'])
        m['res'][s['uid']] = {'won': won, 'draw': draw, 'dr': max(-r0, dr), 'rating': max(0, r0 + dr), 'souls': souls, 'chest': 'gold' if chest else None, 'claimed': False, 'dwins': dwins}


def _tick_match(m, now):
    if m['over']:
        return
    for s in m['p']:
        if s['bot'] and not s['ready'] and now >= s['ready_at']:
            s['pend'] = bot_turn(s['deck']); s['ready'] = True
        if not s['bot'] and now - s['seen'] > GONE_S:
            o = m['p'][1] if s is m['p'][0] else m['p'][0]
            return _end(m, o, 'gone')
    if all(s['ready'] for s in m['p']) or now >= m['deadline']:
        for s in m['p']:
            if not s['ready']:
                s['pend'] = []
        _resolve(m)


def _ticker():
    while True:
        time.sleep(0.5)
        try:
            with LOCK:
                now = time.time(); _matchmake()
                for mid, m in list(MATCH.items()):
                    _tick_match(m, now)
                    if m['over'] and now - m.get('end_ts', now) > 600:
                        MATCH.pop(mid, None)
                    if m['over'] and 'end_ts' not in m:
                        m['end_ts'] = now
        except Exception as e:
            print('duel tick', repr(e), flush=True)


def state(uid):
    with LOCK:
        if uid in QUEUE:
            return {'s': 'search', 'wait': int(time.time() - QUEUE[uid]['ts'])}
        mid = BY_USER.get(uid); m = MATCH.get(mid)
        if not m:
            return {'s': 'idle'}
        me = m['p'][0] if m['p'][0]['uid'] == uid else m['p'][1]; op = m['p'][1] if me is m['p'][0] else m['p'][0]
        me['seen'] = time.time()
        return {'s': 'over' if m['over'] else 'fight', 'id': m['id'], 'round': m['round'], 'left': max(0, int(m['deadline'] - time.time())),
                'me': {'hp': me['hp'], 'max': me['max'], 'ready': me['ready'], 'mill': me['mill']},
                'op': {'name': op['name'], 'rating': op['rating'], 'lvl': op['lvl'], 'hp': op['hp'], 'max': op['max'], 'ready': op['ready'], 'foe': op['foe']},
                'log': [{'round': x['round'], 'me': x['res'][me['uid']], 'op': x['res'][op['uid']]} for x in m['log'][-3:]],
                'res': m['res'].get(uid) if m['over'] else None, 'winner': m['winner'] if m['over'] else None}


def play(uid, rnd, cards, dice):
    with LOCK:
        m = MATCH.get(BY_USER.get(uid))
        if not m or m['over'] or m['round'] != rnd:
            return False
        me = m['p'][0] if m['p'][0]['uid'] == uid else m['p'][1]
        if me['ready']:
            return True
        own = {x['id'] for x in me['deck']}; cards = [c for c in cards if c in own][:5]
        dice = [d for d in (dice or []) if d in FACES][:5]
        if len(set(cards)) != len(cards) or not can_pay(cards, dice):
            cards = []
        me['pend'] = cards; me['ready'] = True
        if all(s['ready'] for s in m['p']):
            _resolve(m)
        return True


def leave(uid):
    with LOCK:
        QUEUE.pop(uid, None)
        m = MATCH.get(BY_USER.get(uid))
        if m and not m['over']:
            me = m['p'][0] if m['p'][0]['uid'] == uid else m['p'][1]; op = m['p'][1] if me is m['p'][0] else m['p'][0]
            _end(m, op, 'leave')


def claim(uid):
    with LOCK:
        m = MATCH.get(BY_USER.get(uid))
        r = m and m['over'] and m['res'].get(uid)
        if not r or r['claimed']:
            return None
        r['claimed'] = True; BY_USER.pop(uid, None)
        return {'souls': r['souls'], 'chest': r['chest']}
