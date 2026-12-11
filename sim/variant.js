// node sim/variant.js <card> '<json patch>' [fights] — value of one card variant (start deck + card) without editing game.js
'use strict';
const { run, G } = require('./battle');
const [id, patch, nn] = process.argv.slice(2), n = +(nn || 1000);
Object.assign(G.CARDS[id], JSON.parse(patch || '{}'));
const base = G.START.map((c) => ({ id: c, lv: 1 }));
const deck = G.START.includes(id) ? base : [...base, { id, lv: 1 }];
const r = G.DEMONS.map((d) => run(deck, d, n, 3).win);
console.log(`${id} ${patch}: ` + r.map((x) => (x * 100).toFixed(0).padStart(4)).join('') + '  avg ' + (r.reduce((s, x) => s + x, 0) / r.length * 100).toFixed(1));
