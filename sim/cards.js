// node sim/cards.js [fights] [lv]
// Card value: starting deck + one extra card (all at level lv) vs each demon, compared to the starting deck alone;
// then the same with the extra card replacing each starting card (which starter is weakest).
'use strict';
const { run, G } = require('./battle');
const n = +(process.argv[2] || 1500), L = +(process.argv[3] || 1);
const base = G.START.map((id) => ({ id, lv: L }));
const wr = (deck) => G.DEMONS.map((d) => run(deck, d, n, 3).win);
const fmt = (a) => a.map((x) => (x * 100).toFixed(0).padStart(4)).join('') + '  avg ' + (a.reduce((s, x) => s + x, 0) / a.length * 100).toFixed(1);
const b = wr(base);
console.log(`level ${L}, ${n} fights per demon; columns: ${G.DEMONS.map((d) => d.id).join(' ')}`);
console.log('start deck          ' + fmt(b));
for (const id of G.CARD_ORDER) {
  if (G.START.includes(id)) continue;
  const r = wr([...base, { id, lv: L }]);
  console.log(`+ ${id.padEnd(17)} ${fmt(r)}`);
}
console.log('-- starting deck without one card (5 → 4 cards):');
for (const id of G.START) console.log(`- ${id.padEnd(17)} ${fmt(wr(base.filter((c) => c.id !== id)))}`);
console.log('-- per-level: start deck with ONE card raised to level 3:');
for (const id of G.START) console.log(`^ ${id.padEnd(17)} ${fmt(wr(base.map((c) => (c.id === id ? { id, lv: 3 } : c))))}`);
