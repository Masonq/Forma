// Card stats for the server (duels are resolved there): node tools/cards_json.js > server/cards.json — run after changing CARDS in game.js
const { loadData } = require('../sim/engine.js');
const G = loadData(), out = {};
for (const [id, c] of Object.entries(G.CARDS)) out[id] = { req: c.req, dmg: c.dmg || 0, block: c.block || 0, heal: c.heal || 0, next: c.next || 0, weaken: c.weaken || 0, pierce: !!c.pierce, rar: c.rar, up: c.up || {}, name: c.name };
console.log(JSON.stringify({ cards: out, faces: G.FACES, mill: G.MILL_MAX, millDmg: G.MILL_DMG, fb: G.FIRST_BLOOD }, null, 1));
