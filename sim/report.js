// node sim/report.js [fights per demon] [careers]
// The main table: win rate / turns / HP lost / soul-cup hits per demon for
//   new    — the starting deck, level 1;
//   mid    — real decks from simulated careers after 12 fights (≈ end of day 1);
//   strong — real decks from simulated careers after 40 fights (≈ day 3).
// GAME_JS=/path/to/old/game.js runs it on other numbers.
'use strict';
const { run, G, E } = require('./battle');
const { career } = require('./campaign');
const { rng } = require('./engine');
const N = +(process.argv[2] || 3000), C = +(process.argv[3] || 24), ONLY = process.env.ONLY;

const decks = { new: [G.START.map((id) => ({ id, lv: 1 }))], mid: [], strong: [] };
for (let p = 0; p < C; p++) {
  const { log } = career(5000 + p, 40, {});
  const at = (f) => log.timeline[f - 1].deck.split(' ').map((s) => ({ id: s.replace(/\d+$/, ''), lv: +s.match(/\d+$/)[0] }));
  decks.mid.push(at(12)); decks.strong.push(at(40));
}
const out = {};
for (const [name, list] of Object.entries(decks)) {
  if (ONLY && name !== ONLY) continue;
  out[name] = {};
  const lvs = list.map((d) => d.reduce((a, c) => a + c.lv, 0) / d.length);
  console.log(`\n== ${name}: ${list.length} deck(s), avg card level ${(lvs.reduce((a, b) => a + b, 0) / lvs.length).toFixed(2)}${list.length === 1 ? ' — ' + list[0].map((c) => c.id + c.lv).join(' ') : ''}`);
  console.log('demon       win%  turns(win)  hpLost  cup/fight  3★%');
  for (const d of G.DEMONS) {
    let w = 0, t = 0, l = 0, m = 0, s3 = 0, n = 0;
    const per = Math.ceil(N / list.length);
    list.forEach((deck, i) => { const r = run(deck, d, per, 11 + i); w += r.win * per; t += r.turns * r.win * per; l += r.lost * per; m += r.mill * per; s3 += r.stars[3] * per; n += per; });
    out[name][d.id] = { win: w / n, turns: t / Math.max(1, w), lost: l / n, cup: m / n, s3: s3 / n };
    console.log(`${d.id.padEnd(10)} ${(w / n * 100).toFixed(1).padStart(5)}  ${(t / Math.max(1, w)).toFixed(1).padStart(10)}  ${(l / n).toFixed(1).padStart(6)}  ${(m / n).toFixed(2).padStart(9)}  ${(s3 / n * 100).toFixed(0).padStart(3)}`);
  }
}
// card usage over the strong decks: how often a card is in a deck and how often it is played when it is
const use = {};
if (!ONLY) for (const list of [decks.mid, decks.strong]) for (const deck of list) {
  for (const d of G.DEMONS) {
    const r = run(deck, d, 100, 99);
    for (const c of deck) { const u = (use[c.id] = use[c.id] || { decks: 0, turns: 0, plays: 0, dmg: 0 }); u.decks++; u.turns += r.stats.turns; u.plays += r.stats.plays[c.id] || 0; u.dmg += r.stats.cardDmg[c.id] || 0; }
  }
}
if (!ONLY) console.log('\ncard usage in mid+strong career decks (deck share across 2×' + C + ' decks; played per turn when in deck; damage per play):');
if (!ONLY) for (const id of G.CARD_ORDER) { const u = use[id]; if (!u) { console.log(`${id.padEnd(10)} never chosen`); continue; } console.log(`${id.padEnd(10)} in ${(u.decks / 4 / (2 * C) * 100).toFixed(0).padStart(3)}% of decks, played ${(u.plays / u.turns * 100).toFixed(0).padStart(3)}% of turns${u.dmg ? `, ${(u.dmg / Math.max(1, u.plays)).toFixed(1)} dmg/play` : ''}`); }
if (process.env.DECKS_OUT) require('fs').writeFileSync(process.env.DECKS_OUT, JSON.stringify(decks));
if (process.env.JSON_OUT) require('fs').writeFileSync(process.env.JSON_OUT, JSON.stringify(out, null, 1));
