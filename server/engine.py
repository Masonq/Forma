"""Shadow Duel rules. Pure, JSON-serialisable state; the server is the only place where a duel is computed."""
import json, os, copy

DATA = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'src', 'cards.json'), encoding='utf8'))
CARDS = {c['id']: c for c in DATA['cards']}
DECKS = DATA['decks']
LANES, HP, HAND_MAX, MANA_START, MANA_MAX, CAP = 4, 30, 7, 4, 10, 5
SECOND = int(os.environ.get('SECOND', 1))
BUFFS = ['surge', 'aegis', 'bloom', 'echo', 'fury', 'leech', 'resonance', 'phantom']
CHANCE = dict(turn=.18, kill=.25, legendary=.40)


class Illegal(Exception):
    pass


class Duel:
    def __init__(self, s):
        self.s, self.ev, self.quiet = s, [], False

    # ---------- setup ----------
    @classmethod
    def new(cls, decks, names, seed, first=0, ranked=False):
        d = cls(dict(rng=(seed or 1) & 0xFFFFFFFF, uid=0, active=first, first=first, n=0, winner=None, ranked=ranked, players=[]))
        for i in (0, 1):
            deck = list(decks[i]); d.shuffle(deck)
            d.s['players'].append(dict(name=names[i], hp=HP, mana=0, cap=MANA_START - 1, deck=deck, hand=[], board=[None] * LANES, art=None,
                discard=[], buff=None, syn=[], dead=0, harvest=False, bonus=0, strong=False, cycle=False, echo=False, dealt=0, kills=0))
        for i in (0, 1):
            for _ in range(5): d.draw(i, silent=True)
        d.P(1 - first)['cap'] += SECOND   # going second is made up for with one more mana
        d.start_turn()
        return d

    def rnd(self):
        x = self.s['rng']; x ^= (x << 13) & 0xFFFFFFFF; x ^= x >> 17; x ^= (x << 5) & 0xFFFFFFFF
        self.s['rng'] = x
        return x / 0x100000000

    def shuffle(self, a):
        for i in range(len(a) - 1, 0, -1):
            j = int(self.rnd() * (i + 1)); a[i], a[j] = a[j], a[i]

    def P(self, i): return self.s['players'][i]

    def emit(self, t, **k):
        if not self.quiet: self.ev.append(dict(t=t, **k, snap=copy.deepcopy(self.s)))

    # ---------- stats ----------
    def bonus(self, i, u):
        p, tags = self.P(i), CARDS[u['id']]['tags']
        a = h = 0
        if 'pact' in p['syn'] and 'shadow' in tags: a += 1
        if 'oath' in p['syn'] and 'oath' in tags: h += 1
        if 'cycle' in p['syn']: a += 2
        if 'aura' in p['syn'] and CARDS[u['id']]['rar'] != 'legendary':
            if u['aura']: a += 1
            else: h += 1
        if p['art']:
            for op, n in CARDS[p['art']['id']]['art']:
                if op == 'atkAll': a += n
        b = p['buff'] and p['buff']['k']
        if b == 'surge': a += 2
        if b == 'resonance' and 'oath' in tags: a += 1; h += 1
        return min(CAP, a), min(CAP, h)

    def atk(self, i, u): return u['atk'] + self.bonus(i, u)[0]
    def maxhp(self, i, u): return u['hp'] + self.bonus(i, u)[1]

    # ---------- synergies ----------
    def sync(self):
        for i in (0, 1):
            p = self.P(i)
            us = [CARDS[u['id']] for u in p['board'] if u]
            n = lambda t: sum(t in c['tags'] for c in us)
            ok = dict(pact=n('shadow') >= 2, oath=n('oath') >= 2, cycle=p['cycle'] and bool(us), blade=n('blade') >= 2,
                      aura=any(c['rar'] == 'legendary' for c in us) and len(us) > 1)
            p['syn'] = [k for k in p['syn'] if ok[k]]
            for k in ('cycle', 'aura', 'pact', 'oath', 'blade'):
                if ok[k] and k not in p['syn'] and len(p['syn']) < 2:
                    p['syn'].append(k); self.emit('syn', p=i, k=k)
            for u in p['board']:   # losing a bonus never kills by itself
                if u: u['dmg'] = min(u['dmg'], self.maxhp(i, u) - 1)
            if not p['strong'] and (('pact' in p['syn'] and n('shadow') >= 3) or ('oath' in p['syn'] and n('oath') >= 3)):
                p['strong'] = True; self.give_buff(i)

    def strong(self, i, k, tag):
        p = self.P(i)
        return k in p['syn'] and sum(tag in CARDS[u['id']]['tags'] for u in p['board'] if u) >= 3

    # ---------- buffs ----------
    def roll(self, i, why):
        if self.quiet: return
        if self.rnd() < CHANCE[why] * (.8 if self.s['ranked'] else 1): self.give_buff(i)

    def give_buff(self, i):
        if self.quiet: return
        p = self.P(i); us = [u for u in p['board'] if u]; pool = []
        for k in BUFFS:   # never hand out a buff that would do nothing
            if k in ('surge', 'aegis', 'fury', 'leech') and not us: continue
            if k == 'resonance' and not any('oath' in CARDS[u['id']]['tags'] for u in us): continue
            if k == 'echo' and not any(CARDS[h['id']]['type'] == 'spell' for h in p['hand']): continue
            if k == 'phantom' and not p['hand']: continue
            pool.append(k)
        k = pool[int(self.rnd() * len(pool))]
        self.drop_buff(i)
        # a buff won outside of the main phase lasts through the owner's next turn, otherwise it would expire unused
        late = not (self.s['active'] == i and self.s.get('phase') == 'main')
        if k == 'bloom':
            self.mana(i, 2); self.emit('buff', p=i, k=k); return
        p['buff'] = dict(k=k, left=(2 if k == 'resonance' else 1) + (1 if late else 0))
        if k == 'aegis':
            for u in us:
                if not u['shield']: u['shield'] = 1; u['aegis'] = 1
        if k == 'phantom':
            best = max(p['hand'], key=lambda h: CARDS[h['id']]['cost']); best['free'] = 1
        self.emit('buff', p=i, k=k); self.sync()

    def drop_buff(self, i):
        p = self.P(i)
        if not p['buff']: return
        if p['buff']['k'] == 'aegis':
            for u in p['board']:
                if u and u.pop('aegis', 0): u['shield'] = 0
        for h in p['hand']: h.pop('free', None)
        p['buff'] = None
        for u in p['board']:
            if u: u['dmg'] = min(u['dmg'], self.maxhp(i, u) - 1)

    # ---------- primitives ----------
    def mana(self, i, n):
        p = self.P(i)
        if self.s['active'] == i and self.s.get('phase') == 'main': p['mana'] = min(MANA_MAX, p['mana'] + n)
        else: p['bonus'] += n

    def draw(self, i, silent=False):
        p = self.P(i)
        if len(p['hand']) >= HAND_MAX: return
        if not p['deck']:
            p['deck'], p['discard'] = p['discard'], []
            self.shuffle(p['deck']); self.hero(i, 5, 'deck')
            if not p['deck'] or self.over(): return
        self.s['uid'] += 1
        h = dict(uid=self.s['uid'], id=p['deck'].pop()); p['hand'].append(h)
        if not silent: self.emit('draw', p=i, uid=h['uid'])

    def over(self): return self.s['winner'] is not None

    def hero(self, i, n, why=''):
        if self.over() or n <= 0: return
        p = self.P(i); p['hp'] = max(0, p['hp'] - n); self.P(1 - i)['dealt'] += n
        self.emit('hero', p=i, n=n, why=why)
        if p['hp'] == 0: self.s['winner'] = 1 - i; self.emit('end', winner=1 - i)

    def heal(self, i, n):
        p = self.P(i); n = min(n, HP - p['hp'])
        if n > 0: p['hp'] += n; self.emit('heal', p=i, n=n)

    def hit(self, i, l, n, by, sweep=False):
        """damage to the unit of player i in lane l; returns excess damage"""
        u = self.P(i)['board'][l]
        if not u or n <= 0: return 0
        if u['shield']:
            u['shield'] = 0; u.pop('aegis', 0); self.emit('shield', p=i, l=l); return 0
        left = self.maxhp(i, u) - u['dmg']; u['dmg'] += n
        self.emit('hit', p=i, l=l, n=n)
        if u['dmg'] >= self.maxhp(i, u):
            if not sweep: self.kill(i, l, by)
            return max(0, n - left)
        return 0

    def kill(self, i, l, by=None):
        p = self.P(i); u = p['board'][l]; c = CARDS[u['id']]
        p['board'][l] = None; p['discard'].append(u['id'])
        self.emit('die', p=i, l=l, id=u['id'])
        if 'shadow' in c['tags'] or 'void' in c['tags']: p['dead'] += 1
        for op, n in c.get('death', ()):
            if op == 'dmgHero': self.hero(1 - i, n, 'death')
            if op == 'draw':
                for _ in range(n): self.draw(i)
            if op == 'mana': self.mana(i, n)
            if self.over(): return
        self.sync()
        if p['dead'] >= 3 and not p['harvest']:
            p['harvest'] = True; self.mana(i, 2); self.emit('syn', p=i, k='harvest'); self.draw(i)
        if by is not None and by != i:
            k = self.P(by); k['kills'] += 1
            if k['buff'] and k['buff']['k'] == 'leech': self.heal(by, 2)
            self.roll(by, 'kill')

    def sweep(self, i, n, by):
        for l in range(LANES):
            if not self.over(): self.hit(i, l, n, by, sweep=True)
        for l in range(LANES):
            u = self.P(i)['board'][l]
            if u and u['dmg'] >= self.maxhp(i, u) and not self.over(): self.kill(i, l, by)

    def run(self, i, ops, lane=None, target=None):
        o = 1 - i
        for op, n in ops:
            if self.over(): return
            if op == 'dmgHero': self.hero(o, n, 'spell')
            elif op == 'selfDmg': self.hero(i, n, 'cost')
            elif op == 'heal': self.heal(i, n)
            elif op == 'draw':
                for _ in range(n): self.draw(i)
            elif op == 'dmgTarget':
                if target is not None: self.hit(o, target, n, i)
            elif op == 'dmgLane': self.hit(o, lane, n, i)
            elif op == 'dmgAll': self.sweep(o, n, i)
            elif op == 'shieldAll':
                for u in self.P(i)['board']:
                    if u: u['shield'] = 1; u.pop('aegis', 0)
                self.emit('fx', p=i, k='shield')
            elif op == 'buffAll':
                for u in self.P(i)['board']:
                    if u: u['atk'] += n; u['hp'] += n
                self.emit('fx', p=i, k='grow')
            elif op in ('freezeLane', 'freezeAll'):
                for l in range(LANES):
                    u = self.P(o)['board'][l]
                    if u and (op == 'freezeAll' or l == lane): u['frozen'] = 1; self.emit('freeze', p=o, l=l)

    # ---------- turn ----------
    def start_turn(self):
        s = self.s; i = s['active']; p = self.P(i); s['n'] += 1; s['phase'] = 'start'
        p['cap'] = min(MANA_MAX, p['cap'] + 1)
        p['mana'] = min(MANA_MAX, p['cap'] + p['bonus'] + (1 if self.strong(i, 'pact', 'shadow') else 0)); p['bonus'] = 0
        for u in p['board']:
            if u: u['ready'] = 1
        if p['buff'] and p['buff']['k'] == 'aegis' and p['buff']['left'] <= 1: self.drop_buff(i)
        self.emit('turn', p=i)
        if self.strong(i, 'oath', 'oath'):
            c = [u for u in p['board'] if u and 'oath' in CARDS[u['id']]['tags'] and not u['shield']]
            if c: c[0]['shield'] = 1; self.emit('fx', p=i, k='shield')
        if p['art']:
            self.run(i, [x for x in CARDS[p['art']['id']]['art'] if x[0] != 'atkAll'])
            if self.over(): return
        if s['n'] > 1: self.draw(i)
        s['phase'] = 'main'
        if not self.over(): self.roll(i, 'turn')

    def cost(self, h): return 0 if h.get('free') else CARDS[h['id']]['cost']

    def moves(self, i):
        p, o = self.P(i), self.P(1 - i); out = [None]
        for h in p['hand']:
            c = CARDS[h['id']]
            if self.cost(h) > p['mana']: continue
            if c['type'] == 'unit': out += [(h['uid'], l) for l in range(LANES)]
            elif c.get('target'): out += [(h['uid'], l) for l in range(LANES) if o['board'][l]]
            else: out.append((h['uid'], None))
        return out

    def act(self, i, uid=None, lane=None):
        """The single main action of a turn: play a card or pass (uid=None). Then units attack and the turn ends."""
        s, p = self.s, self.P(i)
        if self.over() or s['active'] != i or s['phase'] != 'main': raise Illegal('not your turn')
        if uid is None: self.emit('pass', p=i)
        else:
            h = next((x for x in p['hand'] if x['uid'] == uid), None)
            if not h: raise Illegal('no card')
            c, cost = CARDS[h['id']], self.cost(h)
            if cost > p['mana']: raise Illegal('mana')
            if c['type'] == 'unit' or c.get('target'):
                if lane not in range(LANES) or isinstance(lane, bool): raise Illegal('lane')
            else: lane = None
            if c.get('target') and not self.P(1 - i)['board'][lane]: raise Illegal('target')
            p['hand'].remove(h); p['mana'] -= cost
            self.play(i, c, h, lane)
        if not self.over(): s['phase'] = 'attack'; self.attack(i)
        if not self.over(): self.finish(i)

    def play(self, i, c, h, lane):
        p = self.P(i)
        if c['type'] == 'unit':
            old = p['board'][lane]
            if old: p['discard'].append(old['id'])
            kw = c.get('kw', ())
            p['board'][lane] = dict(uid=h['uid'], id=c['id'], atk=c['atk'], hp=c['hp'], dmg=0, shield=int('shield' in kw),
                                    ready=int('charge' in kw), frozen=0, aura=int(self.rnd() < .5))
            self.emit('play', p=i, id=c['id'], uid=h['uid'], l=lane)
            self.sync(); self.run(i, c.get('play', ()), lane=lane)
        elif c['type'] == 'artifact':
            if p['art']: p['discard'].append(p['art']['id'])
            p['art'] = dict(id=c['id'], left=c['turns'])
            self.emit('play', p=i, id=c['id'], uid=h['uid'], l=None); self.sync()
        else:
            p['discard'].append(c['id'])
            self.emit('play', p=i, id=c['id'], uid=h['uid'], l=lane)
            if 'eclipse' in c['tags']: p['cycle'] = True; self.sync()
            times = 1
            if p['buff'] and p['buff']['k'] == 'echo': times = 2; self.drop_buff(i)
            for t in range(times):
                if t: self.emit('fx', p=i, k='echo')
                self.run(i, c['play'], target=lane)
        if not self.over() and c['rar'] == 'legendary': self.roll(i, 'legendary')

    def attack(self, i):
        p, o = self.P(i), 1 - i
        for l in range(LANES):
            u = p['board'][l]
            if not u or self.over(): continue
            if u['frozen']: u['frozen'] = 0; self.emit('thaw', p=i, l=l); continue
            if not u['ready']: continue
            c = CARDS[u['id']]; n = self.atk(i, u); kw = c.get('kw', ())
            if 'blade' in p['syn'] and 'blade' in c['tags']: n += 1
            if p['buff'] and p['buff']['k'] == 'fury' and n > 0: n *= 2; self.emit('fx', p=i, k='fury'); self.drop_buff(i)
            if n <= 0: continue
            foe = self.P(o)['board'][l]
            self.emit('attack', p=i, l=l, hero=not foe, n=n)
            if foe:
                over = self.hit(o, l, n, i)
                if 'pierce' in kw and over and not self.over(): self.hero(o, over, 'pierce')
            else: self.hero(o, n, 'attack')
            if 'lifesteal' in kw and not self.over(): self.heal(i, (n + 1) // 2)

    def finish(self, i):
        p = self.P(i); p['cycle'] = False; p['mana'] = 0
        b = p['buff']
        if b:
            b['left'] -= 1
            if b['left'] <= 0 and b['k'] != 'aegis': self.drop_buff(i)
            elif b['k'] == 'aegis': b['left'] = 1
        if p['art']:
            p['art']['left'] -= 1
            if p['art']['left'] <= 0: p['discard'].append(p['art']['id']); p['art'] = None; self.emit('fx', p=i, k='artend')
        self.sync()
        self.s['active'] = 1 - i; self.start_turn()

    def surrender(self, i):
        if not self.over(): self.s['winner'] = 1 - i; self.emit('end', winner=1 - i)

    # ---------- what one player is allowed to see ----------
    def view(self, me, s=None):
        d = Duel(s or self.s)
        def side(i, own):
            p = d.P(i)
            v = {k: p[k] for k in ('name', 'hp', 'mana', 'cap', 'buff', 'syn', 'art', 'dead', 'dealt', 'kills')}
            v.update(deck=len(p['deck']), hand=len(p['hand']),
                board=[u and dict(uid=u['uid'], id=u['id'], atk=d.atk(i, u), hp=d.maxhp(i, u) - u['dmg'], max=d.maxhp(i, u),
                       shield=u['shield'], ready=u['ready'], frozen=u['frozen']) for u in p['board']])
            if own: v['cards'] = [dict(uid=h['uid'], id=h['id'], cost=d.cost(h)) for h in p['hand']]
            return v
        x = d.s
        return dict(me=side(me, True), opp=side(1 - me, False), mine=x['active'] == me, n=x['n'],
                    over=x['winner'] is not None, won=x['winner'] == me if x['winner'] is not None else None)

    def events(self, me):
        out = []
        for e in self.ev:
            e2 = {k: v for k, v in e.items() if k != 'snap'}
            if 'p' in e2: e2['mine'] = e2.pop('p') == me
            if e2['t'] == 'draw' and not e2['mine']: e2.pop('uid')
            if e2['t'] == 'end': e2['won'] = e2.pop('winner') == me
            e2['v'] = self.view(me, e['snap']); out.append(e2)
        return out


# ---------- bot ----------
def value(d, i):
    if d.over(): return 1e6 if d.s['winner'] == i else -1e6
    t = 0
    for k, sg in ((i, 1), (1 - i, -1)):
        p = d.P(k); t += sg * (p['hp'] * 1.0 + (0 if p['hp'] > 10 else (p['hp'] - 10) * 1.2) + len(p['hand']) * 1.8)
        for l, u in enumerate(p['board']):
            if not u: continue
            a, h = d.atk(k, u), d.maxhp(k, u) - u['dmg']
            t += sg * (a * 1.5 + h * .9 + (2 if u['shield'] else 0) - (a * .6 if u['frozen'] else 0))
            f = d.P(1 - k)['board'][l]
            if not f: t += sg * a * .7
        if p['art']:
            m = sum(1 for u in p['board'] if u)
            t += sg * p['art']['left'] * sum(dict(atkAll=1.6 * m, dmgHero=1.0, heal=.7).get(op, 0) * n for op, n in CARDS[p['art']['id']]['art'])
        t += sg * len(p['syn']) * 1.2
    return t


def bot_move(d, i, skill=1.0, rnd=None):
    ms = d.moves(i)
    if rnd and rnd() > skill: return ms[int(rnd() * len(ms))]   # an easier bot simply blunders more often
    best, bv = None, -1e18
    for m in ms:
        q = Duel(copy.deepcopy(d.s)); q.quiet = True
        q.act(i, *(m or (None, None)))
        v = value(q, i)
        if v > bv: best, bv = m, v
    return best
