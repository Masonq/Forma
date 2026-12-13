// Wraps every Russian string of game.js in T`…` (once; already tagged templates are left alone): NODE_PATH=… node tools/i18n_wrap.js
const acorn = require('acorn'), walk = require('acorn-walk'), fs = require('fs');
const F = __dirname + '/../game.js', src = fs.readFileSync(F, 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module' });
const cy = /[А-Яа-яЁё]/, ed = [];
walk.fullAncestor(ast, (n, anc) => {
  const p = anc[anc.length - 2];
  if (n.type === 'Literal' && typeof n.value === 'string' && cy.test(n.value)) {
    if (p && p.type === 'Property' && p.key === n && !p.computed) return;
    if (p && (p.type === 'ImportDeclaration' || p.type === 'ExportNamedDeclaration')) return;
    ed.push([n.start, n.end, 'T`' + n.value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`']);
  }
  if (n.type === 'TemplateLiteral' && n.quasis.some((q) => cy.test(q.value.cooked)) && !(p && p.type === 'TaggedTemplateExpression')) ed.push([n.start, n.start, 'T']);
});
ed.sort((a, b) => b[0] - a[0] || b[1] - a[1]);
let out = src; for (const [s, e, t] of ed) out = out.slice(0, s) + t + out.slice(e);
fs.writeFileSync(F, out); console.log('wrapped', ed.length);
