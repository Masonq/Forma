// node sim/battle.js [fights] [deck-profile]  — win rates per demon for the fixed player profiles
'use strict';
const { loadData, makeEngine, rng } = require('./engine');
const G = loadData(); const E = makeEngine(G);

const PROFILES = {
  // starting deck, everything level 1
  new: G.START.map((id) => ({ id, lv: 1 })),
  // ~10-15 fights in: commons upgraded once or twice, one rare picked up
  mid: [['slash', 2], ['whirl', 3], ['fireball', 3], ['ward', 2], ['cut', 2], ['bleed', 2]].map(([id, lv]) => ({ id, lv })),
  // ~40+ fights: commons near max, rares/epics levelled, a legend
  strong: [['whirl', 4], ['fireball', 4], ['ward', 4], ['bleed', 3], ['brand', 3], ['inferno', 2]].map(([id, lv]) => ({ id, lv })),
};

function run(deck, demon, n, seed = 1, alpha, casual, hp) {
  const R = rng(seed), stats = { turns: 0, plays: {}, cardDmg: {}, millHits: 0, dealt: 0, burnDmg: 0 };
  let wins = 0, wTurns = 0, lost = 0, stars = [0, 0, 0, 0], why = {}, tolls = 0, fire = 0, steals = 0;
  for (let i = 0; i < n; i++) {
    const r = E.fight(deck, demon, { rand: R, stats, alpha, casual, hp });
    const rw = E.reward(r, demon, null, R);
    if (r.won) { wins++; wTurns += r.turns; stars[rw.stars]++; } else why[r.why] = (why[r.why] || 0) + 1;
    lost += r.lostHp; tolls += r.tolls; fire += r.fire; steals += r.steals;
  }
  return { win: wins / n, turns: wins ? wTurns / wins : 0, lost: lost / n, mill: stats.millHits / n, stats, stars: stars.map((s) => s / n), why, n, tolls: tolls / n, fire: fire / n, steals: steals / n };
}
module.exports = { run, PROFILES, G, E };

if (require.main === module) {
  const n = +(process.argv[2] || 3000), only = process.argv[3], casual = process.argv[4] === 'casual';
  for (const [p, deck] of Object.entries(PROFILES)) {
    if (only && p !== only) continue;
    console.log(`\n== ${p}: ${deck.map((c) => c.id + c.lv).join(' ')}`);
    for (const d of G.DEMONS) {
      const r = run(deck, d, n, 1, undefined, casual);
      const top = Object.entries(r.stats.plays).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / r.stats.turns * 100).toFixed(0)}%`).join(', ');
      console.log(`${d.id.padEnd(10)} win ${(r.win * 100).toFixed(1).padStart(5)}%  turns ${r.turns.toFixed(1)}  hpLost ${r.lost.toFixed(1)}  cup/fight ${r.mill.toFixed(2)}  stars1/2/3 ${r.stars.slice(1).map((x) => (x * 100).toFixed(0)).join('/')}  ${JSON.stringify(r.why)}\n           plays/turn: ${top}`);
    }
  }
}
