// node sim/tune.js <demonIdx> <hpList> <atkMultList> [fights] [profile]
// Grid search: demon HP × attack multiplier → win rate and turns for a profile (default: new).
'use strict';
const { run, PROFILES, G } = require('./battle');
const [di, hps, ams, nn, prof] = process.argv.slice(2);
const d0 = isNaN(+di) ? G.DEMONS.find((d) => d.id === di) : G.DEMONS[+di], n = +(nn || 1500);
// mid / c1 / strong use career decks saved by `DECKS_OUT=sim/decks.json node sim/report.js` (each with its hunter health); di may be an index or a demon id
const J = !prof || prof === 'new' ? null : require('./decks.json'), decks = J ? J.decks[prof] : [PROFILES.new], hpl = J ? J.hps[prof] : [G.HP(1)];
const scale = (m, k) => m.map((mv) => mv.map((x) => (x.t === 'atk' ? { ...x, v: Math.round(x.v * k) } : x)));
console.log(`${d0.id}: profile ${prof || 'new'}, ${n} fights per cell`);
for (const hp of hps.split(',').map(Number)) {
  const row = [];
  for (const k of ams.split(',').map(Number)) {
    const d = { ...d0, hp, moves: scale(d0.moves, k) };
    let w = 0, t = 0; const per = Math.ceil(n / decks.length);
    decks.forEach((deck, i) => { const r = run(deck, d, per, 7 + i, undefined, false, hpl[i]); w += r.win; t += r.turns * r.win; });
    row.push(`${(w / decks.length * 100).toFixed(0).padStart(3)}%/${(t / Math.max(1e-9, w)).toFixed(1)}`);
  }
  console.log(`hp ${String(hp).padStart(3)} | ` + row.join('  '));
}
console.log('atk mult: ' + ams);
