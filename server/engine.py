"""Battle engine for Кости Судьбы. Server-authoritative; any number of fighters split into two teams.

A battle is a plain dict (JSON-serialisable). Fighters act in `order`; a human fighter's turn has two phases:
  roll -> (reroll) -> commit dice to Атака/Защита/Ресурс -> act (play cards) -> end.
Ghosts (AI-controlled player snapshots) and mobs act instantly on the server; events are appended to `ev`
so clients can replay them.
"""
import random, time
import content as C

RNG = random.SystemRandom()
TURN_SEC = 45


def fighter_player(i, team, uid, name, ava, cards, kind='human', hp=40, lvl=1):
    deck = [c for c in cards['deck'] if c in C.CARDS][:C.DECK] or list(C.STARTER)
    lvls = {c: cards['lv'].get(c, 1) for c in deck}
    d = deck[:]; RNG.shuffle(d)
    return {'i': i, 'team': team, 'kind': kind, 'uid': uid, 'name': name, 'ava': ava, 'hp': hp, 'mx': hp, 'arm': 0, 'mana': 0,
            'hand': [], 'deck': d, 'disc': [], 'lv': lvls, 'st': {}, 'dice': [0, 0, 0], 'rr': 0, 'lvl': lvl}


def fighter_mob(i, team, mid, tier=0, hpmul=1.0, hp=None):
    ru, en, base, moves, boss = C.ENEMIES[mid]
    mx = int(round(base * (1 if boss else 1.6) * (1 + 0.15 * tier) * hpmul))
    f = {'i': i, 'team': team, 'kind': 'mob', 'mob': mid, 'name': ru, 'en': en, 'boss': boss, 'hp': hp if hp is not None else mx, 'mx': mx,
         'arm': 0, 'st': {}, 'tier': tier}
    f['intent'] = pick_intent(f)
    return f


def pick_intent(f):
    moves = C.ENEMIES[f['mob']][3]
    tot = sum(w for _, _, w in moves); x = RNG.uniform(0, tot)
    for op, v, w in moves:
        x -= w
        if x <= 0: break
    v = int(round(v * (1 if f['boss'] else 1.5) * (1 + 0.12 * f.get('tier', 0)))) + f['st'].get('buff', 0) * (op in ('atk', 'aoe'))
    return [op, v]


def new_battle(bid, mode, fighters, meta=None):
    b = {'id': bid, 'mode': mode, 'f': fighters, 'order': interleave(fighters), 'turn': -1, 'phase': 'roll', 'over': None,
         'ev': [], 'e': 0, 'seq': 0, 'ts': int(time.time()), 'dl': 0, 'meta': meta or {}, 'round': 0}
    advance(b)
    return b


def interleave(fs):
    a = [f['i'] for f in fs if f['team'] == 0]; z = [f['i'] for f in fs if f['team'] == 1]
    out = []
    for k in range(max(len(a), len(z))):
        if k < len(a): out.append(a[k])
        if k < len(z): out.append(z[k])
    return out


def emit(b, **e):
    b['e'] += 1; e['e'] = b['e']; b['ev'].append(e)
    if len(b['ev']) > 120: b['ev'] = b['ev'][-120:]


def alive(b, team): return [f for f in b['f'] if f['team'] == team and f['hp'] > 0]


def cur(b): return b['f'][b['order'][b['turn']]] if b['turn'] >= 0 else None


def check_over(b):
    if b['over']: return True
    for t in (0, 1):
        if not alive(b, t):
            b['over'] = {'win': 1 - t}; emit(b, t='over', win=1 - t); return True
    return False


def draw(f, n):
    for _ in range(n):
        if len(f['hand']) >= 7: return
        if not f['deck']:
            if not f['disc']: return
            f['deck'] = f['disc']; f['disc'] = []; RNG.shuffle(f['deck'])
        f['hand'].append(f['deck'].pop())


def roll3(f):
    bonus = f['st'].pop('dice', 0)
    f['dice'] = [min(6, RNG.randint(1, 6) + bonus) for _ in range(3)]


def hit(b, src, tgt, n, pierce=False, kind='dmg'):
    """returns hp actually lost"""
    if n <= 0 or tgt['hp'] <= 0: return 0
    if src is not None and src['st'].get('weak'): n = int(round(n * 0.7))
    blocked = 0
    if not pierce:
        blocked = min(tgt['arm'], n); tgt['arm'] -= blocked; n -= blocked
    lost = min(tgt['hp'], n); tgt['hp'] -= lost
    emit(b, t=kind, s=src['i'] if src else -1, d=tgt['i'], n=lost, bl=blocked, hp=tgt['hp'], arm=tgt['arm'])
    if tgt['hp'] <= 0: emit(b, t='die', d=tgt['i'])
    return lost


def heal(b, f, n):
    n = min(n, f['mx'] - f['hp'])
    if n > 0: f['hp'] += n; emit(b, t='heal', d=f['i'], n=n, hp=f['hp'])


def armor(b, f, n):
    f['arm'] += n; emit(b, t='arm', d=f['i'], n=n, arm=f['arm'])


def status(b, f, k, n):
    f['st'][k] = f['st'].get(k, 0) + n; emit(b, t='st', d=f['i'], k=k, n=f['st'][k])


def default_target(b, f):
    foes = alive(b, 1 - f['team'])
    return min(foes, key=lambda x: (x['hp'], x['i'])) if foes else None


def resolve_target(b, f, tgt):
    if tgt is not None and 0 <= tgt < len(b['f']):
        t = b['f'][tgt]
        if t['team'] != f['team'] and t['hp'] > 0: return t
    return default_target(b, f)


# ---------------- turn flow ----------------
def advance(b):
    """Move to the next living fighter and start its turn; runs AI turns until a human must act or the battle ends."""
    guard = 0
    while not check_over(b) and guard < 50:
        guard += 1
        b['turn'] = (b['turn'] + 1) % len(b['order'])
        if b['turn'] == 0: b['round'] += 1
        f = cur(b)
        if f['hp'] <= 0: continue
        start_turn(b, f)
        if check_over(b): break
        if f['hp'] <= 0: continue
        if f['kind'] == 'human':
            b['dl'] = int(time.time()) + TURN_SEC; b['seq'] += 1; return
        if f['kind'] == 'mob': mob_turn(b, f)
        else: ghost_turn(b, f)
        end_turn(b, f, auto=True)
    b['seq'] += 1


def start_turn(b, f):
    emit(b, t='turn', i=f['i'])
    f['arm'] = 0
    p = f['st'].get('poison', 0)
    if p:
        hit(b, None, f, p, pierce=True, kind='poison')
        f['st']['poison'] = p - 1
        if not f['st']['poison']: f['st'].pop('poison')
    if f['hp'] <= 0 or f['kind'] == 'mob': return
    b['phase'] = 'roll'
    f['mana'] = 1; f['rr'] = 1 + f['st'].pop('rr', 0)
    draw(f, C.HAND - len(f['hand']))
    roll3(f)
    emit(b, t='roll', i=f['i'], dice=f['dice'])


def end_turn(b, f, auto=False):
    for k in ('weak',):
        if f['st'].get(k):
            f['st'][k] -= 1
            if not f['st'][k]: f['st'].pop(k)
    f['st'].pop('boost', None); f['st'].pop('atkplus', None)
    if f['kind'] == 'mob': f['intent'] = pick_intent(f)
    emit(b, t='end', i=f['i'])
    if not auto: advance(b)


# ---------------- human actions ----------------
class Bad(Exception): pass


def act(b, f, op, a):
    if b['over']: raise Bad('over')
    if cur(b) is not f: raise Bad('not your turn')
    if op == 'reroll':
        if b['phase'] != 'roll' or f['rr'] <= 0: raise Bad('no reroll')
        keep = a.get('keep') or [False] * 3
        for k in range(3):
            if not keep[k]: f['dice'][k] = RNG.randint(1, 6)
        f['rr'] -= 1; emit(b, t='roll', i=f['i'], dice=f['dice'], re=1)
    elif op == 'commit':
        if b['phase'] != 'roll': raise Bad('phase')
        s = a.get('slots') or {}
        commit(b, f, s.get('a'), s.get('d'), s.get('r'), a.get('tgt'))
    elif op == 'play':
        play(b, f, a.get('k'), a.get('tgt'))
    elif op == 'end':
        if b['phase'] == 'roll': auto_commit(b, f)
        if not b['over']: end_turn(b, f)
    else: raise Bad('op')
    check_over(b)
    b['seq'] += 1


def commit(b, f, ia, idd, ir, tgt=None):
    if sorted([ia, idd, ir]) != [0, 1, 2]: raise Bad('slots')
    d = f['dice']
    atk = d[ia] * (2 if f['st'].get('boost') else 1) + f['st'].get('atkplus', 0)
    fate = d[0] == d[1] == d[2]
    if fate: atk = int(atk * 1.5) + 2
    b['phase'] = 'act'
    emit(b, t='commit', i=f['i'], a=d[ia], d=d[idd], r=d[ir], atk=atk, fate=fate)
    t = resolve_target(b, f, tgt)
    if t: hit(b, f, t, atk)
    if d[idd]: armor(b, f, d[idd])
    f['mana'] += d[ir]; emit(b, t='mana', i=f['i'], n=f['mana'])


def auto_commit(b, f, tgt=None):
    o = sorted(range(3), key=lambda k: -f['dice'][k])
    if f['hp'] < f['mx'] * 0.35: commit(b, f, o[1], o[0], o[2], tgt)
    else: commit(b, f, o[0], o[2], o[1], tgt)


def play(b, f, k, tgt=None):
    if not isinstance(k, int) or not 0 <= k < len(f['hand']): raise Bad('card')
    cid = f['hand'][k]; cost = C.CARDS[cid][3]
    if cost > f['mana']: raise Bad('mana')
    f['mana'] -= cost; f['hand'].pop(k); f['disc'].append(cid)
    emit(b, t='card', i=f['i'], c=cid, lv=f['lv'].get(cid, 1), mana=f['mana'])
    t = resolve_target(b, f, tgt)
    dealt = 0
    for op, v in C.effects(cid, f['lv'].get(cid, 1)):
        if op == 'dmg' and t: dealt += hit(b, f, t, v)
        elif op == 'pierce' and t: dealt += hit(b, f, t, v, pierce=True)
        elif op == 'exec' and t: dealt += hit(b, f, t, v * (2 if t['hp'] <= t['mx'] * 0.3 else 1))
        elif op == 'fate' and t: dealt += hit(b, f, t, sum(f['dice']) * v)
        elif op == 'aoe':
            for x in alive(b, 1 - f['team']): dealt += hit(b, f, x, v)
        elif op == 'arm': armor(b, f, v)
        elif op == 'teamarm':
            for x in alive(b, f['team']): armor(b, x, v)
        elif op == 'heal': heal(b, f, v)
        elif op == 'life': heal(b, f, dealt)
        elif op == 'mana': f['mana'] += v; emit(b, t='mana', i=f['i'], n=f['mana'])
        elif op == 'draw': draw(f, v); emit(b, t='draw', i=f['i'], n=v)
        elif op == 'self': hit(b, None, f, v, pierce=True, kind='self')
        elif op == 'poison' and t: status(b, t, 'poison', v)
        elif op == 'poisonall':
            for x in alive(b, 1 - f['team']): status(b, x, 'poison', v)
        elif op == 'weak' and t: status(b, t, 'weak', v)
        elif op == 'cleanse':
            for s in ('poison', 'weak'): f['st'].pop(s, None)
            emit(b, t='st', d=f['i'], k='cleanse', n=0)
        elif op == 'boost': f['st']['boost'] = 1; emit(b, t='st', d=f['i'], k='boost', n=1)
        elif op == 'atkplus': status(b, f, 'atkplus', v)
        elif op == 'reroll':
            if b['phase'] == 'roll': f['rr'] += v
            else: f['st']['rr'] = f['st'].get('rr', 0) + v
        elif op == 'dice':
            if b['phase'] == 'roll':
                f['dice'] = [min(6, x + v) for x in f['dice']]; emit(b, t='roll', i=f['i'], dice=f['dice'], re=1)
            else: status(b, f, 'dice', v)
        if f['hp'] <= 0: break
        if t is not None and t['hp'] <= 0 and op in ('dmg', 'pierce', 'exec', 'fate'): t = resolve_target(b, f, None) or t


# ---------------- AI ----------------
def ghost_turn(b, f):
    # use reroll when the dice are weak
    if sum(f['dice']) < 8 and f['rr'] > 0:
        o = sorted(range(3), key=lambda k: f['dice'][k])
        f['dice'][o[0]] = RNG.randint(1, 6); f['rr'] -= 1; emit(b, t='roll', i=f['i'], dice=f['dice'], re=1)
    # pre-commit buffs
    for k, cid in enumerate(list(f['hand'])):
        if cid in ('b6', 'r7', 'k7') and C.CARDS[cid][3] <= f['mana']:
            play(b, f, f['hand'].index(cid)); break
    auto_commit(b, f)
    for _ in range(8):
        if b['over'] or f['hp'] <= 0: return
        opts = []
        for k, cid in enumerate(f['hand']):
            cost = C.CARDS[cid][3]
            if cost > f['mana']: continue
            eff = dict((op, v) for op, v in C.effects(cid, f['lv'].get(cid, 1)))
            if 'heal' in eff and len(eff) == 1 and f['hp'] > f['mx'] - 5: continue
            if 'self' in eff and f['hp'] <= eff['self'] + 8: continue
            score = sum(eff.get(x, 0) for x in ('dmg', 'pierce', 'aoe', 'exec')) * 1.2 + eff.get('arm', 0) + eff.get('teamarm', 0) \
                + eff.get('heal', 0) * (1.5 if f['hp'] < f['mx'] / 2 else .5) + eff.get('poison', 0) * 1.5 + eff.get('draw', 0) * 3 + eff.get('mana', 0) * 2 + cost
            opts.append((score, k))
        if not opts: return
        play(b, f, max(opts)[1])
        check_over(b)


def mob_turn(b, f):
    op, v = f['intent']
    emit(b, t='intent', i=f['i'], op=op, n=v)
    if op == 'atk':
        t = default_target(b, f)
        if t: hit(b, f, t, v)
    elif op == 'aoe':
        for x in alive(b, 1 - f['team']): hit(b, f, x, v)
    elif op == 'def': armor(b, f, v)
    elif op == 'heal': heal(b, f, v)
    elif op == 'buff': status(b, f, 'buff', v)
    elif op == 'poison':
        t = default_target(b, f)
        if t: status(b, t, 'poison', v)
    elif op == 'weak':
        t = default_target(b, f)
        if t: status(b, t, 'weak', v)
    check_over(b)


def timeout(b):
    """Called lazily: if a human overstays, the AI finishes the turn for them."""
    f = cur(b)
    if b['over'] or not f or f['kind'] != 'human' or time.time() < b['dl']: return False
    if b['phase'] == 'roll': auto_commit(b, f)
    ghost_after = f['kind']; f['kind'] = 'ghost'
    try:
        if not b['over']: ghost_turn_cards(b, f)
    finally: f['kind'] = ghost_after
    if not b['over']: end_turn(b, f)
    b['seq'] += 1
    return True


def ghost_turn_cards(b, f):
    # only the card part of ghost_turn (dice already committed)
    rr, dice = f['rr'], f['dice']
    f['rr'] = 0
    hand_before = None
    for _ in range(8):
        if b['over'] or f['hp'] <= 0: return
        best = None
        for k, cid in enumerate(f['hand']):
            if C.CARDS[cid][3] <= f['mana']: best = k if best is None or C.CARDS[cid][3] > C.CARDS[f['hand'][best]][3] else best
        if best is None or best == hand_before: return
        play(b, f, best); check_over(b)


# ---------------- view ----------------
def view(b, uid):
    me = next((f for f in b['f'] if f['kind'] == 'human' and f.get('uid') == uid), None)
    out = []
    for f in b['f']:
        d = {k: f[k] for k in ('i', 'team', 'kind', 'name', 'hp', 'mx', 'arm', 'st') if k in f}
        if f['kind'] == 'mob': d.update(mob=f['mob'], en=f['en'], boss=f['boss'], intent=f['intent'])
        else:
            d.update(ava=f.get('ava'), mana=f['mana'], dice=f['dice'], rr=f['rr'], nh=len(f['hand']), nd=len(f['deck']), lvl=f.get('lvl', 1), uid=f.get('uid'))
            if f is me: d.update(hand=[{'c': c, 'lv': f['lv'].get(c, 1)} for c in f['hand']], deck_n=len(f['deck']), disc_n=len(f['disc']))
        out.append(d)
    c = cur(b)
    return {'id': b['id'], 'mode': b['mode'], 'f': out, 'me': me['i'] if me else -1, 'turn': c['i'] if c else -1, 'phase': b['phase'],
            'over': b['over'], 'seq': b['seq'], 'e': b['e'], 'ev': b['ev'], 'dl': b['dl'], 'now': int(time.time()), 'meta': b['meta'], 'round': b['round']}
