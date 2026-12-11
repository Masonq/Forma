// node sim/report.js [fights per demon] [careers]
// The main table: win rate / turns / HP lost / soul-cup hits per demon for
//   new    — the starting deck, level 1;
//   mid    — real decks from simulated careers after 12 fights (≈ end of day 1);
//   c1     — the deck and hunter health of each career at the moment circle I is cleared (the player who meets circle II);
//   strong — real decks from simulated careers after 40 fights (≈ day 3).
// Every deck fights with the hunter health it had in its career (new: level 1).
// GAME_JS=/path/to/old/game.js runs it on other numbers.
'use strict';
const { run, G, E } = require('./battle');
const { career } = require('./campaign');
const { rng } = require('./engine');
const N = +(process.argv[2] || 3000), C = +(process.argv[3] || 24), ONLY = process.env.ONLY;

const decks = { new: [G.START.map((id) => ({ id, lv: 1 }))], mid: [], c1: [], strong: [] }, hps = { new: [G.HP(1)], mid: [], c1: [], strong: [] };
const FN = +(process.env.FIGHTS || 40);
for (let p = 0; p < (process.env.DECKS_IN ? 0 : C); p++) {
  const { log } = career(5000 + p, FN, {});
  const at = (f) => log.timeline[f - 1].deck.split(' ').map((s) => ({ id: s.replace(/\d+$/, ''), lv: +s.match(/\d+$/)[0] }));
  decks.mid.push(at(12)); hps.mid.push(log.timeline[11].hp); decks.strong.push(at(FN)); hps.strong.push(log.timeline[FN - 1].hp);
  if (log.c1At) { decks.c1.push(log.c1At.deck); hps.c1.push(log.c1At.hp); }
}
if (process.env.DECKS_IN) { const j = JSON.parse(require('fs').readFileSync(process.env.DECKS_IN)); Object.assign(decks, j.decks); Object.assign(hps, j.hps); }
const out = {};
for (const [name, list] of Object.entries(decks)) {
  if (ONLY && name !== ONLY) continue;
  out[name] = {};
  if (!list.length) { console.log(`\n== ${name}: no decks`); continue; }
  const lvs = list.map((d) => d.reduce((a, c) => a + c.lv, 0) / d.length), hp = hps[name];
  console.log(`\n== ${name}: ${list.length} deck(s), avg card level ${(lvs.reduce((a, b) => a + b, 0) / lvs.length).toFixed(2)}, hunter HP ${Math.min(...hp)}–${Math.max(...hp)}${list.length === 1 ? ' — ' + list[0].map((c) => c.id + c.lv).join(' ') : ''}`);
  console.log('demon       win%  turns(win)  hpLost  cup/fight  3★%  rule');
  for (const d of (process.env.CIRCLE ? G.CIRCLES[+process.env.CIRCLE - 1].demons : G.DEMONS)) {
    let w = 0, t = 0, l = 0, m = 0, s3 = 0, n = 0, to = 0, fi = 0, stl = 0;
    const per = Math.ceil(N / list.length);
    list.forEach((deck, i) => { const r = run(deck, d, per, 11 + i, undefined, false, hp[i]); w += r.win * per; t += r.turns * r.win * per; l += r.lost * per; m += r.mill * per; s3 += r.stars[3] * per; n += per; to += r.tolls * per; fi += r.fire * per; stl += r.steals * per; });
    out[name][d.id] = { win: w / n, turns: t / Math.max(1, w), lost: l / n, cup: m / n, s3: s3 / n };
    const rule = d.toll ? `toll ${(to / n).toFixed(1)} HP/fight` : d.unusedDmg ? `fire ${(fi / n).toFixed(1)} HP/fight` : d.steal ? `thefts ${(stl / n).toFixed(2)}/fight` : '';
    console.log(`${d.id.padEnd(10)} ${(w / n * 100).toFixed(1).padStart(5)}  ${(t / Math.max(1, w)).toFixed(1).padStart(10)}  ${(l / n).toFixed(1).padStart(6)}  ${(m / n).toFixed(2).padStart(9)}  ${(s3 / n * 100).toFixed(0).padStart(3)}  ${rule}`);
  }
}
// card usage over the strong decks: how often a card is in a deck and how often it is played when it is
const use = {};
if (!ONLY) for (const list of [decks.mid, decks.strong]) for (const deck of list) {
  for (const d of G.DEMONS) {
    const r = run(deck, d, 100, 99, undefined, false, hps.strong[0]);
    for (const c of deck) { const u = (use[c.id] = use[c.id] || { decks: 0, turns: 0, plays: 0, dmg: 0 }); u.decks++; u.turns += r.stats.turns; u.plays += r.stats.plays[c.id] || 0; u.dmg += r.stats.cardDmg[c.id] || 0; }
  }
}
if (!ONLY) console.log('\ncard usage in mid+strong career decks (deck share across 2×' + C + ' decks; played per turn when in deck; damage per play):');
if (!ONLY) for (const id of G.CARD_ORDER) { const u = use[id]; if (!u) { console.log(`${id.padEnd(10)} never chosen`); continue; } console.log(`${id.padEnd(10)} in ${(u.decks / G.DEMONS.length / (2 * C) * 100).toFixed(0).padStart(3)}% of decks, played ${(u.plays / u.turns * 100).toFixed(0).padStart(3)}% of turns${u.dmg ? `, ${(u.dmg / Math.max(1, u.plays)).toFixed(1)} dmg/play` : ''}`); }
if (process.env.DECKS_OUT) require('fs').writeFileSync(process.env.DECKS_OUT, JSON.stringify({ decks, hps }));
if (process.env.JSON_OUT) require('fs').writeFileSync(process.env.JSON_OUT, JSON.stringify(out, null, 1));
