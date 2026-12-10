"""Kingdice game rules. Pure functions over a state dict; the API layer loads, calls, saves."""
import random, time, math

BOARD = ['start', 'coin', 'attack', 'coin', 'chest', 'heist', 'shield', 'coin', 'chance', 'attack', 'coin', 'heist',
         'chest', 'coin', 'attack', 'shield', 'coin', 'heist', 'chance', 'coin', 'attack', 'chest', 'coin', 'shield']
N = len(BOARD)
DICE_MAX = 50
REGEN = 300                      # seconds per die
SHIELD_MAX = 3
MULTS = [1, 2, 3, 5, 10, 20]
B_PER_CITY = 5                   # buildings per city
L_MAX = 5                        # levels per building
CITIES = ['Downtown', 'Marina Bay', 'Gold Coast', 'Monte Royale', 'Sky Harbor', 'Diamond Hills', 'Crystal Bay', 'Emerald City',
          'Sunset Strip', 'Platinum Isle', 'Royal Heights', 'Neon Valley']
BUILDINGS = ['casino', 'hotel', 'bank', 'tower', 'marina', 'cars']
CARDS = [  # id, rarity 1..5
    ('watch', 1), ('chips', 1), ('champagne', 2), ('key', 2), ('ring', 3), ('car', 3), ('yacht', 4), ('jet', 4), ('diamond', 5)]
CARD_W = {1: 40, 2: 26, 3: 16, 4: 8, 5: 3}
ALBUM_DICE, ALBUM_COINS_X = 300, 40
PACKS = {  # Telegram Stars shop
    'd80': {'stars': 50, 'dice': 80}, 'd300': {'stars': 150, 'dice': 300}, 'd900': {'stars': 400, 'dice': 900, 'tag': 'best'},
    'd2500': {'stars': 1000, 'dice': 2500}, 'sh': {'stars': 25, 'shields': 3}}
DAILY_DICE, DAILY_GAP = 25, 20 * 3600
REF_DICE = 25
NPC = ['Viktor', 'Elena', 'Marco', 'Sofia', 'Luca', 'Nina', 'Oscar', 'Mila', 'Leon', 'Ava', 'Felix', 'Iris']


def base(city):
    """Coin unit of the current city: everything scales from it."""
    return int(2000 * 1.6 ** city)


def bld_kinds(city):
    """Which 5 of the 6 building art pieces this city uses (rotates so each city looks a bit different)."""
    o = city % 6
    return [BUILDINGS[(o + i) % 6] for i in range(B_PER_CITY)]


def cost(city, b, lvl):
    """Price to build level lvl+1 of building b."""
    k = min(5.3, 2.0 + city * 1.1)
    return int(base(city) * k * (lvl + 1) * (1 + 0.12 * b) / 100) * 100


def repair_cost(city, b, lvl):
    return max(100, int(cost(city, b, max(0, lvl - 1)) * 0.3 / 100) * 100)


def new_state():
    return {'v': 1, 'coins': 5000, 'dice': DICE_MAX, 'dice_ts': int(time.time()), 'shields': 1, 'pos': 0, 'city': 0,
            'b': [0] * B_PER_CITY, 'dmg': [0] * B_PER_CITY, 'cards': {}, 'album_done': 0, 'mult': 1,
            'daily_ts': 0, 'rolls': 0, 'nw': 0, 'pending': None, 'gifts_day': '', 'gifts_n': 0, 'tut': 0}


def regen(s, now=None):
    now = now or int(time.time())
    if s['dice'] >= DICE_MAX:
        s['dice_ts'] = now; return s
    gained = (now - s['dice_ts']) // REGEN
    if gained > 0:
        s['dice'] = min(DICE_MAX, s['dice'] + gained)
        s['dice_ts'] = now if s['dice'] >= DICE_MAX else s['dice_ts'] + gained * REGEN
    return s


def next_die_in(s, now=None):
    now = now or int(time.time())
    return 0 if s['dice'] >= DICE_MAX else max(1, REGEN - (now - s['dice_ts']))


def networth(s):
    """Total value invested: finished cities + current buildings. Used for ranking and to scale heists."""
    nw = 0
    for c in range(s['city']):
        nw += sum(cost(c, b, l) for b in range(B_PER_CITY) for l in range(L_MAX))
    nw += sum(cost(s['city'], b, l) for b in range(B_PER_CITY) for l in range(s['b'][b]))
    return nw


def draw_card(rng):
    tot = sum(CARD_W[r] for _, r in CARDS); x = rng.random() * tot
    for cid, r in CARDS:
        x -= CARD_W[r]
        if x <= 0: return cid
    return CARDS[0][0]


def add_cards(s, n, rng):
    got = []
    for _ in range(n):
        c = draw_card(rng); s['cards'][c] = s['cards'].get(c, 0) + 1; got.append(c)
    return got


def album_check(s):
    """Album complete -> one-time reward per season."""
    if s['album_done'] or not all(s['cards'].get(c, 0) > 0 for c, _ in CARDS): return None
    s['album_done'] = 1; coins = base(s['city']) * ALBUM_COINS_X
    s['dice'] += ALBUM_DICE; s['coins'] += coins
    return {'dice': ALBUM_DICE, 'coins': coins}


def roll(s, mult, rng):
    """Move the token. Returns the outcome; tile effects needing a target set s['pending'] for the API to fill in."""
    if s.get('pending'): return {'err': 'pending'}
    if mult not in MULTS or s['dice'] < mult: return {'err': 'dice'}
    s['dice'] -= mult
    if s['dice'] < DICE_MAX and s['dice'] + mult >= DICE_MAX: s['dice_ts'] = int(time.time())
    s['mult'] = mult; s['rolls'] += 1
    d1, d2 = rng.randint(1, 6), rng.randint(1, 6)
    frm = s['pos']; to = (frm + d1 + d2) % N; s['pos'] = to
    B = base(s['city']); out = {'d': [d1, d2], 'from': frm, 'to': to, 'tile': BOARD[to], 'mult': mult}
    if frm + d1 + d2 >= N:                        # passed or landed on START
        bonus = int(B * 1.5) * mult; s['coins'] += bonus; out['start'] = bonus
    t = BOARD[to]
    if t == 'coin':
        g = int(B * rng.uniform(0.8, 1.3)) * mult; s['coins'] += g; out['coins'] = g
    elif t == 'shield':
        if s['shields'] < SHIELD_MAX: s['shields'] += 1; out['shield'] = 1
        else: g = int(B * 0.6) * mult; s['coins'] += g; out['coins'] = g; out['shield_full'] = 1
    elif t == 'chest':
        n = 1 + (mult >= 5) + (mult >= 20); out['cards'] = add_cards(s, n, rng)
        g = int(B * 0.5) * mult; s['coins'] += g; out['coins'] = g
        a = album_check(s)
        if a: out['album'] = a
    elif t == 'chance':
        x = rng.random()
        if x < 0.28: g = 3 + (mult >= 5) * 2; s['dice'] += g; out['chance'] = 'dice'; out['dice'] = g
        elif x < 0.62: g = int(B * 2) * mult; s['coins'] += g; out['chance'] = 'jackpot'; out['coins'] = g
        elif x < 0.82: out['chance'] = 'card'; out['cards'] = add_cards(s, 1, rng); a = album_check(s); out.update({'album': a} if a else {})
        else: g = min(s['coins'], int(B * 0.5) * mult); s['coins'] -= g; out['chance'] = 'tax'; out['coins'] = -g
    elif t in ('attack', 'heist'):
        s['pending'] = {'kind': t, 'mult': mult, 'ts': int(time.time())}
        out['pending'] = t
    return out


def attack_reward(s, mult, blocked, lvl):
    B = base(s['city'])
    return int(B * (1.0 if blocked else 3.0 + 0.4 * lvl)) * mult


def heist_pot(s, target_coins, mult, rng):
    """Values hidden in the 9 safes. Pot is a share of the victim's cash, floored so a raid is always worth it."""
    B = base(s['city'])
    pot = max(B * 9 * mult, min(int(target_coins * 0.4), B * 24 * mult))
    vals = [0.42, 0.24, 0.14, 0.08, 0.05, 0.03, 0.02, 0.01, 0.01]
    v = [int(pot * x / 100) * 100 for x in vals]; rng.shuffle(v)
    return v


def build(s, b):
    if not (0 <= b < B_PER_CITY): return {'err': 'bad'}
    c = s['city']; lvl = s['b'][b]
    if s['dmg'][b]:
        p = repair_cost(c, b, lvl)
        if s['coins'] < p: return {'err': 'coins', 'need': p}
        s['coins'] -= p; s['dmg'][b] = 0; return {'repaired': b, 'spent': p}
    if lvl >= L_MAX: return {'err': 'max'}
    p = cost(c, b, lvl)
    if s['coins'] < p: return {'err': 'coins', 'need': p}
    s['coins'] -= p; s['b'][b] += 1; out = {'built': b, 'lvl': s['b'][b], 'spent': p}
    if all(x >= L_MAX for x in s['b']) and not any(s['dmg']):
        s['city'] += 1; s['b'] = [0] * B_PER_CITY; s['dmg'] = [0] * B_PER_CITY
        s['dice'] += 100; s['shields'] = SHIELD_MAX; out['city_up'] = {'city': s['city'], 'dice': 100}
    s['nw'] = networth(s)
    return out


def damage(s, b):
    """Victim side of an attack. Shield absorbs; otherwise the building is damaged (or loses a level if already damaged)."""
    if s['shields'] > 0: s['shields'] -= 1; return 'blocked'
    if s['b'][b] <= 0: return 'empty'
    if s['dmg'][b]: s['b'][b] = max(0, s['b'][b] - 1); s['dmg'][b] = 0; s['nw'] = networth(s); return 'destroyed'
    s['dmg'][b] = 1; return 'damaged'


def npc_target(s, kind, rng):
    """A rival when there is nobody real to hit yet. Clearly flagged as npc to the client."""
    city = max(0, s['city'] + rng.choice([-1, 0, 0, 1]))
    lv = [rng.randint(1, 5) for _ in range(B_PER_CITY)] if city < s['city'] else [rng.randint(0, 5) for _ in range(B_PER_CITY)]
    if not any(lv): lv[0] = 1
    return {'id': 0, 'npc': 1, 'name': rng.choice(NPC), 'city': city, 'b': lv, 'dmg': [0] * B_PER_CITY,
            'coins': base(city) * rng.randint(20, 60), 'shields': 1 if rng.random() < 0.3 else 0}


def public_state(s, now=None):
    now = now or int(time.time())
    c = s['city']
    return {**{k: s[k] for k in ('coins', 'dice', 'shields', 'pos', 'city', 'b', 'dmg', 'cards', 'album_done', 'mult', 'rolls', 'tut')},
            'nw': networth(s), 'next_die': next_die_in(s, now), 'dice_max': DICE_MAX, 'kinds': bld_kinds(c),
            'costs': [cost(c, b, s['b'][b]) if s['b'][b] < L_MAX else 0 for b in range(B_PER_CITY)],
            'repair': [repair_cost(c, b, s['b'][b]) for b in range(B_PER_CITY)], 'base': base(c),
            'city_name': CITIES[c % len(CITIES)] + (f' {c // len(CITIES) + 1}' if c >= len(CITIES) else ''),
            'daily_in': max(0, s['daily_ts'] + DAILY_GAP - now), 'pending': (s.get('pending') or {}).get('kind')}
