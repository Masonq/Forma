// Prints the keys T`…` sees at run time (cooked parts joined with {0},{1}…) of every T-tagged template in game.js
const acorn = require('acorn'), walk = require('acorn-walk'), fs = require('fs');
const src = fs.readFileSync(__dirname + '/../game.js', 'utf8'), ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module' }), keys = new Set();
walk.full(ast, (n) => { if (n.type === 'TaggedTemplateExpression' && n.tag.type === 'Identifier' && n.tag.name === 'T') { const q = n.quasi.quasis; keys.add(q.map((x, i) => x.value.cooked + (i < q.length - 1 ? `{${i}}` : '')).join('')); } });
console.log(JSON.stringify([...keys]));
