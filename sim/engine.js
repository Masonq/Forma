// Battle and economy engine for the balance simulator.
// The balance data (cards, demons, chests, souls) is read straight from ../game.js,
// so the simulator always runs on the numbers that are in the game.
'use strict';
const fs = require('fs');
const path = require('path');

// GAME_JS=path/to/game.js runs the simulator on another version (e.g. the numbers before tuning)
const SRC = fs.readFileSync(process.env.GAME_JS || path.join(__dirname, '..', 'game.js'), 'utf8');
function loadData(src = SRC) {
  const a = src.indexOf('const SYM ='), b = src.indexOf('let D = DEMONS[0];');
  if (a < 0 || b < 0) throw new Error('DATA block not found in game.js');
  const body = src.slice(a, b).replace(/const GLYPH = \{[\s\S]*?\n\};\nconst glyph[^\n]*\n/, '');
  // rewards per circle live in CIRCLES[].rew (read with the data); the loss reward is a constant in finish()
  const loss = src.match(/: Math\.round\(F\.dmgDone \/ (\d+)\)\) \* \(x2 \? 2 : 1\);/);
  const hp = src.match(/get hp\(\) \{ return (\d+) \+ (\d+) \* \(hunterLv\(\)\.L - 1\); \}/);
  const turnCap = src.match(/if \(F\.turn > (\d+)\) return finish/);
  const burnAdd = src.match(/F\.burn = Math\.max\(F\.burn, (\d+)\);/);
  const invis = src.match(/if \(invisible\(\)\) d = Math\.round\(d \* ([\d.]+)\)/);
  const startBrim = src.match(/souls: 0, brim: (\d+), keys: (\d+)/);
  const speed = src.match(/return Math\.max\(1, Math\.ceil\(left \/ (\d+)\)\);/);
  const lostChest = src.match(/Math\.round\(CHESTS\[t\]\.souls\[1\] \* ([\d.]+)\)/);
  if (!speed || !lostChest) throw new Error('chest constants not found in game.js');
  if (!loss || !hp || !turnCap || !burnAdd || !invis || !startBrim) throw new Error('reward/rule constants not found in game.js');
  const T = (s, ...v) => s.reduce((a, x, i) => a + x + (i < v.length ? v[i] : ''), '');   // game.js writes its texts as T`…`
  const data = new Function('T', body + '\nreturn { SYM, FACES, RARS, CARDS, CARD_ORDER, START, MAX_LV, NEED, COST, CHESTS, CH_ORDER, DROP, SPIN_UP, SHOP, MILL_MAX, MILL_DMG, FIRST_BLOOD, CIRCLES, DEMONS };')(T);
  data.LOSS_DIV = +loss[1];
  data.HP = (L) => +hp[1] + +hp[2] * (L - 1);   // hunter health at level L
  data.HUNTER = { hp: data.HP(1) };
  data.TURN_CAP = +turnCap[1]; data.BURN_ADD = +burnAdd[1]; data.INVIS = +invis[1];
  data.SPEED_DIV = +speed[1]; data.LOST_CHEST = +lostChest[1];
  data.START_BRIM = +startBrim[1]; data.START_KEYS = +startBrim[2];
  return data;
}

// ---------- fast seeded RNG ----------
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }


function makeEngine(G) {
  const K = G.SYM.length, SI = Object.fromEntries(G.SYM.map((s, i) => [s, i])), Z = () => Array(K).fill(0);
  const FACE_I = G.FACES.map((f) => SI[f]);
  const P = Z(); FACE_I.forEach((i) => (P[i] += 1 / FACE_I.length));
  const stat = (id, k, L) => (G.CARDS[id][k] || 0) + ((G.CARDS[id].up || {})[k] || 0) * (L - 1);
  const reqV = (id) => { const r = Z(); for (const [s, n] of Object.entries(G.CARDS[id].req)) r[SI[s]] += n; return r; };

  // ---- exact probability to complete a need vector with `free` dice in `r` rolls (keep greedy matches) ----
  const memo = new Map();
  const outcomes = [];  // outcomes[n] = list of [counts[4], prob]
  const fact = (k) => { let x = 1; for (let i = 2; i <= k; i++) x *= i; return x; };
  for (let n = 0; n <= 5; n++) {
    const list = [];
    const rec = (i, left, cur) => {
      if (i === K - 1) { const c = [...cur, left]; let pr = fact(n); c.forEach((x, j) => { pr = pr / fact(x) * P[j] ** x; }); list.push([c, pr]); return; }
      for (let a = 0; a <= left; a++) rec(i + 1, left - a, [...cur, a]);
    };
    rec(0, n, []);
    outcomes.push(list);
  }
  function pDone(need, free, r) {
    const ns = need.reduce((a, b) => a + b, 0);
    if (ns === 0) return 1; if (r <= 0 || ns > free) return 0;
    const key = need.join('') + free + r; const m = memo.get(key); if (m !== undefined) return m;
    let p = 0;
    for (const [cnt, pr] of outcomes[free]) {
      const nn = Z(); let kept = 0;
      for (let i = 0; i < K; i++) { const k = Math.min(cnt[i], need[i]); nn[i] = need[i] - k; kept += k; }
      p += pr * pDone(nn, free - kept, r - 1);
    }
    memo.set(key, p); return p;
  }

  // ---- one fight ----
  // deck: [{id, lv}], demon: DEMONS entry, opts: { alpha, rand, stats }
  function fight(deck, demon, opts) {
    const casual = !!opts.casual, R = opts.rand, alpha = opts.alpha ?? 1.0, hpMax = opts.hp ?? G.HUNTER.hp, st = opts.stats;
    const cards = deck.map((c) => ({ id: c.id, lv: c.lv, C: G.CARDS[c.id], req: reqV(c.id), n: Object.values(G.CARDS[c.id].req).reduce((a, b) => a + b, 0),
      dmg: stat(c.id, 'dmg', c.lv), block: stat(c.id, 'block', c.lv), heal: stat(c.id, 'heal', c.lv), next: stat(c.id, 'next', c.lv), weaken: stat(c.id, 'weaken', c.lv) }));
    // all card sets that fit in 5 dice
    const sets = [];
    for (let m = 1; m < 1 << cards.length; m++) {
      const req = Z(), ids = []; let n = 0;
      for (let i = 0; i < cards.length; i++) if (m & (1 << i)) { ids.push(i); n += cards[i].n; for (let k = 0; k < K; k++) req[k] += cards[i].req[k]; }
      if (n <= 5) sets.push({ m, ids, req, n });
    }
    const F = { dhp: demon.hp, dsh: 0, php: hpMax, burn: 0, mill: 0, turn: 0, mi: 0, dmgDone: 0, lostHp: 0, millHits: 0, steals: 0, tolls: 0, fire: 0 };
    const fb0 = opts.firstBlood ?? G.FIRST_BLOOD;   // «Первая кровь»: the first strike of the battle hits harder
    const moveOf = (k) => demon.moves[k % demon.moves.length];
    const burnSum = (b) => (b * (b + 1)) / 2;

    // Deterministic result of playing cards in `order` this turn, then the demon's move.
    function outcome(order) {
      const invis = demon.id === 'baal' && F.turn % 2 === 0;
      const per = {}; let dhp = F.dhp, dsh = F.dsh, php = F.php, next = fb0 && !F.struck ? fb0 : 0, spent = 0, block = 0, weak = 0, mill = F.mill, strikes = 0, dealt = 0, souls = 0, millHits = 0, burn = F.burn, cleanse = false, thorn = 0;
      for (const i of order) {
        const c = cards[i];
        if (c.dmg) {
          let d = c.dmg + next; if (invis) d = Math.round(d * G.INVIS); next = 0; strikes++; if (demon.hide && !c.C.pierce) d = Math.max(0, d - demon.hide);
          let abs = 0; if (!c.C.pierce && dsh) { abs = Math.min(dsh, d); dsh -= abs; }
          const skin = demon.skin && d - abs < demon.skin;   // Mammon: a blow weaker than skin after the shield does nothing
          const real = skin ? 0 : Math.min(dhp, d - abs); dhp -= real; dealt += real; per[i] = real;
        }
        if (c.block) block += demon.blockMul ? Math.round(c.block * demon.blockMul) : c.block;
        if (c.heal) php = Math.min(hpMax, php + c.heal);
        if (c.next) next += c.next;
        if (c.weaken) weak += c.weaken;
        if (c.C.cleanse) { burn = 0; cleanse = true; }
        mill += c.n; souls += c.n; spent += c.n;   // souls above the cup stay for the next volley
        if (dhp <= 0) return { win: true, dealt, order, millHits, per };
        if (c.dmg && demon.thorns) thorn += demon.thorns;   // Andras: every strike wounds the hunter too
        if (mill >= G.MILL_MAX) { mill -= G.MILL_MAX; millHits++; const real = Math.min(dhp, G.MILL_DMG); dhp -= real; dealt += real; if (dhp <= 0) return { win: true, dealt, order, millHits, per }; }
      }
      // end of turn
      let burnAdd = 0; if (demon.id === 'amon' && strikes === 0) { burnAdd = Math.max(0, G.BURN_ADD - burn); }   // a new fire: max(burn, 4)
      const fire = demon.unusedDmg ? (5 - spent) * demon.unusedDmg : 0;   // Aim: every die not spent burns (no block)
      let taken = fire + thorn;
      const rg = (demon.rage || 0) * (F.turn - 1) + (demon.jealous || 0) * order.length, wm = demon.wrath && dhp < demon.hp * demon.wrathAt ? 1 + demon.wrath : 1;   // Berith's rage, Satan's wrath
      for (const x of moveOf(F.mi)) if (x.t === 'atk') for (let k = 0; k < (x.n || 1); k++) { const v = Math.max(0, Math.round((x.v + rg) * wm) - weak), a = Math.min(block, v); block -= a; taken += v - a; }
      const php2 = php - taken;
      const burnFuture = burnSum(burn + burnAdd) - burnSum(burn);  // extra burn this choice costs (cleanse saves the rest)
      const burnSaved = cleanse ? burnSum(F.burn) : 0;
      const dead = php2 <= 0 || php2 - (burn + burnAdd) <= 0;
      return { win: false, dealt, order, millHits, per, dhp, dsh, php: php2, mill, burn: burn + burnAdd, taken, fire, healed: php - F.php + 0, souls, dead, burnFuture, burnSaved };
    }
    function score(o) {
      if (o.win) return 10000 - 0;
      const millVal = o.souls * G.MILL_DMG / G.MILL_MAX - o.millHits * G.MILL_DMG;  // souls already counted in dealt when the cup fires
      const hpLeft = Math.max(1, o.php);
      // taking damage hurts more the closer we are to death
      const w = alpha * (1 + 12 / hpLeft);
      return o.dealt + millVal - w * (o.taken - Math.max(0, o.healed) + o.burnFuture - o.burnSaved) - (o.dead ? 5000 : 0);
    }
    function bestOrder(set) {
      const ids = set.ids; let best = null;
      const perms = ids.length === 1 ? [ids] : ids.length === 2 ? [ids, [ids[1], ids[0]]] : permute(ids);
      for (const p of perms) { const o = outcome(p); const s = score(o); if (!best || s > best.s) best = { s, o }; }
      return best;
    }

    for (;;) {
      F.turn++;
      if (F.turn > G.TURN_CAP) return finish(false, 'cap');
      if (demon.fort) F.dsh += demon.fort;   // Sabnock's stone shield every turn
      if (F.burn > 0) { F.php -= F.burn; F.lostHp += F.burn; if (st) st.burnDmg += F.burn; F.burn--; if (F.php <= 0) return finish(false, 'burn'); }
      const maxRolls = demon.id === 'belphegor' || (demon.id === 'agares' && F.turn % 3 === 0) ? 2 : 3;
      const nd = demon.chainEvery && F.turn % demon.chainEvery === 0 ? 4 : 5;   // Gaap: one die in chains — neither kept nor spent
      const tollW = demon.toll ? alpha * (1 + 12 / Math.max(1, F.php)) * demon.toll : 0;   // Plutus: what a paid re-roll costs the bot
      // value of every set this turn (independent of dice)
      const base = score(outcome([]));
      const val = sets.map((s) => { const b = bestOrder(s); return { gain: Math.max(0, b.s - base), o: b.o }; });
      if (opts.log) opts.log("  base " + base.toFixed(1) + " " + sets.map((s, j) => s.ids.map((i) => cards[i].id).join("+") + ":" + val[j].gain.toFixed(1)).join(" "));
      // rolling
      let dice = Array(nd).fill(-1), kept = Array(nd).fill(false), rolls = maxRolls;
      for (let first = true; ; first = false) {
        if (!first && demon.toll) { F.php -= demon.toll; F.lostHp += demon.toll; F.tolls += demon.toll; }
        for (let i = 0; i < nd; i++) if (!kept[i]) dice[i] = FACE_I[Math.floor(R() * FACE_I.length)];
        rolls--;
        const cnt = Z(); dice.forEach((d) => cnt[d]++);
        // choose a target set by expected gain
        let bi = -1, be = 0, bestNow = 0;
        for (let j = 0; j < sets.length; j++) {
          const s = sets[j], g = val[j].gain; if (g <= 0) continue;
          if (casual && s.ids.length > 1) { /* a casual player aims at one card at a time */ const ok = s.req.every((r, k) => r <= cnt[k]); if (ok && g > bestNow) bestNow = g; continue; }
          const need = Z(); let have = 0;
          for (let k = 0; k < K; k++) { const h = Math.min(cnt[k], s.req[k]); need[k] = s.req[k] - h; have += h; }
          const ok = need.every((x) => x === 0);
          if (ok && g > bestNow) bestNow = g;
          const e = ok ? g : g * pDone(need, nd - have, rolls);
          if (e > be) { be = e; bi = j; }
        }
        if (opts.log) opts.log(`  roll ${dice.join("")} left ${rolls} target ${bi >= 0 ? sets[bi].ids.map((i) => cards[i].id).join("+") : "-"} E ${be.toFixed(1)} now ${bestNow.toFixed(1)}`);
        if (rolls <= 0 || bi < 0 || be <= bestNow + tollW + 1e-9 || (demon.toll && F.php <= demon.toll)) break;
        // keep the dice for the target, reroll the rest
        const need = sets[bi].req.slice(); kept = dice.map((d) => (need[d] > 0 ? (need[d]--, true) : false));
        if (kept.every(Boolean)) break;
      }
      // play the best set the dice allow
      const cnt = Z(); dice.forEach((d) => cnt[d]++);
      let pj = -1, pg = 0;
      for (let j = 0; j < sets.length; j++) { const s = sets[j]; if (s.req.every((r, k) => r <= cnt[k]) && val[j].gain > pg) { pg = val[j].gain; pj = j; } }
      // the values were computed before the tolls were paid: recount the chosen set with today's health
      if (demon.toll && F.tolls) for (const v of val) v.o = null;
      const o = pj >= 0 ? (val[pj].o || bestOrder(sets[pj]).o) : outcome([]);
      if (st) { st.turns++; if (pj >= 0) for (const i of o.order) { const id = cards[i].id; st.plays[id] = (st.plays[id] || 0) + 1; } st.millHits += o.millHits; }
      if (st && pj >= 0) for (const [i, d] of Object.entries(o.per)) st.cardDmg[cards[i].id] = (st.cardDmg[cards[i].id] || 0) + d;
      if (opts.log) opts.log(`t${F.turn} php${F.php} dhp${F.dhp} mill${F.mill} burn${F.burn} dice ${dice.join("")} play ${pj >= 0 ? o.order.map((i) => cards[i].id).join("+") : "-"} dealt ${o.dealt} taken ${o.taken}`);
      if (pj >= 0 && o.order.some((i) => cards[i].dmg)) F.struck = true;  // «Первая кровь» (opts.firstBlood) — only for what-if runs, not in the game yet
      F.dmgDone += o.dealt; F.millHits += o.millHits;
      if (st) st.dealt += o.dealt;
      if (o.win) { F.dhp = 0; return finish(true); }
      if (demon.steal && F.turn % demon.stealEvery === 0 && o.dhp >= demon.hp * demon.stealStop) F.steals++;   // Mammon steals souls (economy only)
      F.fire += o.fire || 0;
      F.dhp = o.dhp; F.mill = o.mill; F.lostHp += Math.max(0, F.php - o.php); F.php = o.php; F.burn = o.burn;
      // demon shield from this move lasts through the next turn
      F.dsh = 0; for (const x of moveOf(F.mi)) if (x.t !== 'atk') F.dsh += x.v;
      if (demon.regen && F.turn % demon.regenEvery === 0) F.dhp = Math.min(demon.hp, F.dhp + demon.regen);   // Vepar's tide
      F.mi++;
      if (F.php <= 0) return finish(false, 'hit');
    }
    function finish(won, why) { return { won, why, turns: F.turn, lostHp: Math.min(hpMax, F.lostHp), php: Math.max(0, F.php), dmgDone: F.dmgDone, millHits: F.millHits, steals: F.steals, tolls: F.tolls, fire: F.fire }; }
  }
  function permute(a) { if (a.length <= 1) return [a]; const out = []; a.forEach((x, i) => permute([...a.slice(0, i), ...a.slice(i + 1)]).forEach((p) => out.push([x, ...p]))); return out; }

  // ---- rewards, exactly as finish() in game.js ----
  function reward(res, demon, M, R) {
    const stars = res.won ? 1 + (res.lostHp <= G.HUNTER.hp * 0.5 ? 1 : 0) + (res.turns <= demon.best ? 1 : 0) : 0;
    const RW = demon.c.rew;
    const souls = res.won ? (demon.prince ? RW.prince : RW.souls) + Math.max(0, demon.best - res.turns) * RW.turn : Math.round(res.dmgDone / G.LOSS_DIV);
    const brim = res.won ? (demon.prince ? RW.pbrim : RW.brim) : 0;
    let chest = null;
    if (M && !res.won && res.steals) M.souls = Math.round(M.souls * (1 - demon.steal) ** res.steals);   // a lost fight keeps what Mammon stole
    if (M && res.won) {
      M.wins++;
      chest = M.wins === 1 ? 'iron' : G.CH_ORDER[Math.min(G.CH_ORDER.length - 1, pickW(G.DROP[stars], R) + RW.chestUp)];
      if (demon.prince && G.CH_ORDER.indexOf(chest) < G.CH_ORDER.indexOf(RW.pmin)) chest = RW.pmin;
    }
    return { stars, souls, brim, chest };
  }
  function pickW(w, R) { let r = R() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < w.length; i++) if ((r -= w[i]) < 0) return i; return w.length - 1; }

  // ---- chest opening, same logic as openChest() in game.js ----
  function openChest(M, t0, R) {
    const rnd = (n) => Math.floor(R() * n);
    const pth = [t0]; for (let q = 0; q < 3; q++) { const t = pth[pth.length - 1]; pth.push(G.CHESTS[t].next && R() < G.SPIN_UP[t] ? G.CHESTS[t].next : t); }
    const T = pth[3], C = G.CHESTS[T];
    const loot = { t: T, souls: C.souls[0] + rnd(C.souls[1] - C.souls[0] + 1), cards: {}, conv: 0, fresh: [] };
    const room = (k) => { const c = M.cards[k] || { lv: 1, n: -1 }; let r = -c.n; for (let j = c.lv; j < G.MAX_LV; j++) r += G.NEED[G.CARDS[k].rar][j - 1]; return r - (loot.cards[k] || 0); };
    const by = (r0) => { for (let i = G.RARS.indexOf(r0); i >= 0; i--) { const p = G.CARD_ORDER.filter((k) => G.CARDS[k].rar === G.RARS[i] && room(k) > 0); if (p.length) return p; } return []; };
    const add = (k, n) => { while (n > 0) { if (!k) { const v = n * 60; loot.conv += v; M.souls += v; return; } const take = Math.min(n, Math.max(0, room(k))); if (take) { loot.cards[k] = (loot.cards[k] || 0) + take; n -= take; } if (n > 0) { const p = by(G.CARDS[k].rar); k = p.length ? p[rnd(p.length)] : null; } } };
    let left = C.cards;
    if (C.sure) { const pool = by(C.sure), k = pool.length ? pool[rnd(pool.length)] : null, n = Math.max(1, Math.round(C.cards * { rare: 0.3, epic: 0.12, legend: 0.06 }[C.sure])); add(k, n); left -= n; }
    const stacks = Math.min(left, T === 'bone' ? 2 : T === 'iron' ? 3 : 4);
    for (let s = 0; s < stacks && left > 0; s++) { const r = G.RARS[pickW(C.odds, R)], pool = by(r), k = pool.length ? pool[rnd(pool.length)] : null, n = s === stacks - 1 ? left : Math.max(1, Math.round(left * (0.35 + R() * 0.3))); add(k, n); left -= n; }
    for (const [k, n] of Object.entries(loot.cards)) {
      if (!M.cards[k]) { M.cards[k] = { lv: 1, n: n - 1 }; loot.fresh.push(k); } else M.cards[k].n += n;
      let rm = 0; for (let j = M.cards[k].lv; j < G.MAX_LV; j++) rm += G.NEED[G.CARDS[k].rar][j - 1];
      const ex = Math.max(0, M.cards[k].n - rm); if (ex) { M.cards[k].n -= ex; const v = ex * [5, 15, 60, 200][G.RARS.indexOf(G.CARDS[k].rar)]; loot.conv += v; M.souls += v; }
    }
    M.souls += loot.souls;
    return loot;
  }

  return { fight, reward, openChest, stat, pDone };
}

module.exports = { loadData, makeEngine, rng };
