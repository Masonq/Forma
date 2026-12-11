// node sim/campaign.js [players] [fights]
// Plays whole careers: fight → rewards → chests → upgrades → deck choice, with the game's own economy.
// Shows how fast a player grows, what they own when they reach each demon and their win rate there.
'use strict';
const { G, E } = require('./battle');
const { rng } = require('./engine');

function fresh() { const cards = {}; G.START.forEach((id) => (cards[id] = { lv: 1, n: 0 })); return { souls: 0, brim: G.START_BRIM, keys: G.START_KEYS, chests: [null, null, null, null], cards, prog: 0, wins: 0, xp: 0, deck: [...G.START] }; }
// hunter level and battle health, as hunterLv()/HUNTER.hp in game.js (XP_NEED = 40 + 20·(L−1))
const lvOf = (xp) => { let L = 1; while (xp >= 40 + (L - 1) * 20) { xp -= 40 + (L - 1) * 20; L++; } return L; };
const hpOf = (M) => G.HP(lvOf(M.xp));
const deckOf = (M) => M.deck.map((id) => ({ id, lv: M.cards[id].lv }));

// quick strength of a deck: win rate against a demon (cached)
const cache = new Map();
function strength(M, deckIds, demon, R) {
  const deck = deckIds.map((id) => ({ id, lv: M.cards[id].lv })), key = demon.id + hpOf(M) + deck.map((c) => c.id + c.lv).sort().join();
  if (cache.has(key)) return cache.get(key);
  let w = 0, t = 0; const n = 120;
  for (let i = 0; i < n; i++) { const r = E.fight(deck, demon, { rand: R, hp: hpOf(M) }); if (r.won) { w++; t += r.turns; } }
  const v = w / n - (w ? t / w : 30) * 0.004;  // prefer faster wins on ties
  cache.set(key, v); return v;
}
// the player keeps improving the deck by single swaps while it helps
function chooseDeck(M, demon, R) {
  const own = Object.keys(M.cards);
  let deck = M.deck.filter((id) => own.includes(id));
  for (const id of own) if (deck.length < 6 && !deck.includes(id)) deck.push(id);
  let cur = strength(M, deck, demon, R);
  for (let guard = 0; guard < 6; guard++) {
    let best = null;
    for (const out of deck) for (const inn of own) if (!deck.includes(inn)) {
      const d2 = deck.map((x) => (x === out ? inn : x)), v = strength(M, d2, demon, R);
      if (v > cur + 0.01 && (!best || v > best.v)) best = { v, d2 };
    }
    if (!best) break; deck = best.d2; cur = best.v;
  }
  M.deck = deck;
}
function upgradeAll(M, log) {
  for (let again = true; again;) {
    again = false;
    // cards in the deck first, cheapest first
    const ids = Object.keys(M.cards).sort((a, b) => (M.deck.includes(b) - M.deck.includes(a)) || (M.cards[a].lv - M.cards[b].lv));
    for (const id of ids) {
      const c = M.cards[id]; if (c.lv >= G.MAX_LV) continue;
      const need = G.NEED[G.CARDS[id].rar][c.lv - 1], cost = G.COST[c.lv - 1];
      if (c.n >= need && M.souls >= cost) { M.souls -= cost; c.n -= need; c.lv++; log.ups++; log.soulsSpent += cost; again = true; }
    }
  }
}

// Time model: sessions of SESSION fights (FIGHT_MIN minutes each), gaps between sessions cycle through GAPS.
// Only one chest unlocks at a time (as in the game); the player starts a timer whenever none is running,
// uses the key on the best chest, merges twins when all slots are full.
// opts.brim: 'save' (hoards), 'speed' (spends brimstone to open chests at once), 'shop' (buys shop chests).
const SESSION = 4, FIGHT_MIN = 3, GAPS = [240, 240, 720];
const val = (t) => G.CH_ORDER.indexOf(t);
function career(seed, fights, opts = {}) {
  const R = rng(seed), M = fresh(), brimMode = opts.brim || 'save';
  const log = { ups: 0, soulsSpent: 0, chests: {}, opened: {}, reach: {}, fightsAt: {}, timeline: [], lostChests: 0, brimSpent: 0 };
  const slots = [null, null, null, null]; let t = 0;
  const speedCost = (c) => Math.max(1, Math.ceil((c.u ? Math.max(0, c.u - t) : G.CHESTS[c.t].min) / G.SPEED_DIV));
  const open = (i) => { E.openChest(M, slots[i].t, R); log.opened[slots[i].t] = (log.opened[slots[i].t] || 0) + 1; slots[i] = null; };
  function act(leaving) {
    for (let i = 0; i < 4; i++) if (slots[i] && slots[i].u && slots[i].u <= t) open(i);
    if (M.keys > 0) { let bi = -1; slots.forEach((c, i) => { if (c && !c.u && (bi < 0 || val(c.t) > val(slots[bi].t))) bi = i; }); if (bi >= 0 && val(slots[bi].t) >= 2) { M.keys--; open(bi); } }
    if (brimMode === 'speed') for (;;) { let bi = -1; slots.forEach((c, i) => { if (c && speedCost(c) <= M.brim && (bi < 0 || val(c.t) > val(slots[bi].t))) bi = i; }); if (bi < 0) break; M.brim -= speedCost(slots[bi]); log.brimSpent += speedCost(slots[bi]); open(bi); }
    if (brimMode === 'shop') while (M.brim >= G.SHOP[0].brim) { M.brim -= G.SHOP[0].brim; log.brimSpent += G.SHOP[0].brim; E.openChest(M, G.SHOP[0].t, R); log.opened.shop = (log.opened.shop || 0) + 1; }
    if (slots.every(Boolean)) for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (slots[i] && slots[j] && !slots[i].u && !slots[j].u && slots[i].t === slots[j].t && G.CHESTS[slots[i].t].next) { slots[i] = { t: G.CHESTS[slots[i].t].next, u: null }; slots[j] = null; }
    if (!slots.some((c) => c && c.u)) {
      let bi = -1; slots.forEach((c, i) => { if (c && (bi < 0 || (leaving ? G.CHESTS[c.t].min > G.CHESTS[slots[bi].t].min : G.CHESTS[c.t].min < G.CHESTS[slots[bi].t].min))) bi = i; });
      if (bi >= 0) slots[bi].u = t + G.CHESTS[slots[bi].t].min;
    }
    upgradeAll(M, log);
  }
  let gi = 0;
  for (let f = 1; f <= fights; f++) {
    act(false);
    const di = Math.min(M.prog, G.DEMONS.length - 1), demon = G.DEMONS[di];
    const own = Object.keys(M.cards).length;
    if (f === 1 || own !== log.own || f % 4 === 0) { chooseDeck(M, demon, R); log.own = own; }
    if (!(demon.id in log.reach)) log.reach[demon.id] = { fight: f, day: t / 1440, deck: deckOf(M).map((c) => c.id + c.lv).join(' '), lv: deckOf(M).reduce((a, c) => a + c.lv, 0) / M.deck.length, hp: hpOf(M) };
    const res = E.fight(deckOf(M), demon, { rand: R, hp: hpOf(M) });
    const rw = E.reward(res, demon, M, R);
    M.xp += res.won ? 20 + rw.stars * 5 + (demon.prince ? 10 : 0) : 5 + Math.min(10, Math.floor(res.dmgDone / 15));
    M.souls += rw.souls; M.brim += rw.brim; t += FIGHT_MIN;
    const stuck = M.prog <= di;  // counts only fights before this demon is first beaten
    if (stuck) (log.fightsAt[demon.id] = log.fightsAt[demon.id] || { n: 0, w: 0, t: 0 }).n++;
    if (res.won) {
      if (stuck) { log.fightsAt[demon.id].w++; log.fightsAt[demon.id].t += res.turns; }
      if (M.prog <= di) M.prog = di + 1;
      const slot = slots.findIndex((c) => !c);
      if (slot < 0) { M.souls += Math.round(G.CHESTS[rw.chest].souls[1] * G.LOST_CHEST); log.lostChests++; } else slots[slot] = { t: rw.chest, u: null };
      log.chests[rw.chest] = (log.chests[rw.chest] || 0) + 1;
    }
    log.timeline.push({ hp: hpOf(M), deck: deckOf(M).map((c) => c.id + c.lv).join(' '), f, day: t / 1440, prog: M.prog, souls: M.souls, brim: M.brim, avgLv: deckOf(M).reduce((a, c) => a + c.lv, 0) / M.deck.length, owned: Object.keys(M.cards).length, won: res.won, demon: demon.id });
    if (M.prog >= G.DEMONS.length && !log.clearAt) log.clearAt = { f, day: t / 1440 };
    const c1 = G.CIRCLES[0].demons.length; if (M.prog >= c1 && !log.c1At) log.c1At = { f, day: t / 1440, deck: deckOf(M), hp: hpOf(M) };
    if (f % SESSION === 0) { act(true); t += GAPS[gi++ % GAPS.length]; }
  }
  return { M, log };
}
module.exports = { career, fresh };

if (require.main === module) {
  const P = +(process.argv[2] || 30), FN = +(process.argv[3] || 40), brim = process.argv[4] || 'save';
  const agg = { reach: {}, fightsAt: {}, clear: [], ups: 0, chests: {}, opened: {}, tl: [], lost: 0, brimSpent: 0 };
  const sample = [];
  for (let p = 0; p < P; p++) {
    const { M, log } = career(1000 + p, FN, { brim });
    for (const [d, v] of Object.entries(log.reach)) (agg.reach[d] = agg.reach[d] || []).push(v);
    for (const [d, v] of Object.entries(log.fightsAt)) { const a = (agg.fightsAt[d] = agg.fightsAt[d] || { n: 0, w: 0, t: 0 }); a.n += v.n; a.w += v.w; a.t += v.t; }
    agg.clear.push(log.clearAt || { f: Infinity, day: Infinity }); (agg.c1 = agg.c1 || []).push(log.c1At || { f: Infinity, day: Infinity }); agg.ups += log.ups; agg.lost += log.lostChests; agg.brimSpent += log.brimSpent;
    for (const [k, v] of Object.entries(log.chests)) agg.chests[k] = (agg.chests[k] || 0) + v;
    for (const [k, v] of Object.entries(log.opened)) agg.opened[k] = (agg.opened[k] || 0) + v;
    log.timeline.forEach((t, i) => { const a = (agg.tl[i] = agg.tl[i] || { lv: 0, owned: 0, souls: 0, brim: 0, won: 0, prog: 0, day: 0 }); a.lv += t.avgLv; a.owned += t.owned; a.souls += t.souls; a.brim += t.brim; a.won += t.won; a.prog += t.prog; a.day += t.day; a.hp = (a.hp || 0) + t.hp; });
    if (p < 3) sample.push(`player ${p}: circle cleared at fight ${log.clearAt ? log.clearAt.f : '-'}; deck after ${FN}: ${deckOf(M).map((c) => c.id + c.lv).join(' ')}; souls ${M.souls}, brim ${M.brim}`);
  }
  const med = (a) => { const s = a.filter(isFinite).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : '-'; };
  console.log(`${P} careers × ${FN} fights, brimstone: ${brim}; sessions of ${SESSION} fights, gaps ${GAPS.join('/')} min`);
  for (const d of G.DEMONS) {
    const r = agg.reach[d.id] || [], a = agg.fightsAt[d.id];
    if (!r.length) { console.log(`${d.id}: never reached`); continue; }
    console.log(`${d.id.padEnd(10)} reached by ${(r.length / P * 100).toFixed(0)}% at fight ${med(r.map((x) => x.fight))} (day ${(+med(r.map((x) => x.day))).toFixed(1)}), deck lv ${(r.reduce((s, x) => s + x.lv, 0) / r.length).toFixed(2)}; win rate while stuck there ${(a.w / a.n * 100).toFixed(0)}% (${(a.n / r.length).toFixed(1)} fights each, ${(a.t / Math.max(1, a.w)).toFixed(1)} turns)`);
  }
  console.log(`circle I cleared by ${(agg.c1.filter((c) => isFinite(c.f)).length / P * 100).toFixed(0)}%, median fight ${med(agg.c1.map((c) => c.f))}, day ${(+med(agg.c1.map((c) => c.day)) || 0).toFixed(1)}, hunter HP ${med(agg.c1.map((c) => c.hp || Infinity))}`);
  console.log(`all circles cleared by ${(agg.clear.filter((c) => isFinite(c.f)).length / P * 100).toFixed(0)}%, median fight ${med(agg.clear.map((c) => c.f))}, day ${(+med(agg.clear.map((c) => c.day)) || 0).toFixed(1)}; upgrades ${(agg.ups / P).toFixed(1)}; chests lost (slots full) ${(agg.lost / P).toFixed(1)}; brim spent ${(agg.brimSpent / P).toFixed(0)}`);
  console.log('chests won: ' + Object.entries(agg.chests).map(([k, v]) => `${k} ${(v / P).toFixed(1)}`).join(', ') + ' | opened: ' + Object.entries(agg.opened).map(([k, v]) => `${k} ${(v / P).toFixed(1)}`).join(', '));
  console.log('fight |  day | deck lv | cards | souls | brim | win% | beaten | hp');
  agg.tl.forEach((a, i) => { if ([0, 2, 4, 7, 11, 15, 19, 29, 39, 49, 59, 79, 99, 119].includes(i)) console.log(`${String(i + 1).padStart(5)} | ${(a.day / P).toFixed(1).padStart(4)} | ${(a.lv / P).toFixed(2).padStart(7)} | ${(a.owned / P).toFixed(1).padStart(5)} | ${String(Math.round(a.souls / P)).padStart(5)} | ${String(Math.round(a.brim / P)).padStart(4)} | ${(a.won / P * 100).toFixed(0).padStart(4)} | ${(a.prog / P).toFixed(2).padStart(6)} | ${(a.hp / P).toFixed(0)}`); });
  sample.forEach((s) => console.log(s));
}
