// #783, core-manifest.md, "where rules are taught": every lesson has its Field guide row.
// Read the actual toast calls, including the alternatives in a choice. A check that only
// walks the rows would miss a lesson whose row had been deleted.
// Run by scope-test.js or directly with node tools/lessons-test.js.
const fs = require('fs');
const path = require('path');
const ok = require('./ok.js');

module.exports = (acorn, scripts) => {
  const walk = require('internal/deps/acorn/acorn-walk/dist/walk');
  const rows = new Map(), lessons = new Set(), errors = [];
  for (const file of scripts.filter(f => f.startsWith('game/'))) {
    const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    walk.ancestor(acorn.parse(source, { ecmaVersion: 'latest', locations: true }), {
      AssignmentExpression({ left, right }) {
        if (left.object?.name !== 'Lessons' || left.property.name !== 'rows') return;
        for (const section of right.elements) for (const row of section.elements[1].elements) {
          const [picture, title, rule, words] = row.elements;
          if (!(picture?.value || picture?.elements?.[0]?.value) || !title?.value || !(rule?.value || rule?.type === 'TemplateLiteral')) errors.push(`${file}:${row.loc.start.line} needs a picture, title and rule`);
          for (const { key } of words?.properties || []) {
            if (rows.has(key.name)) errors.push(`${key.name} belongs to both ${rows.get(key.name)} and ${title.value}`);
            rows.set(key.name, title.value);
          }
        }
      },
      CallExpression(call, state, ancestors) {
        if (call.callee.name !== 'toast' || call.arguments[3]?.value !== 'lesson') return;
        let text = call.arguments[0];
        if (text.type === 'Identifier') { // A refused jump or dash: read the local choice of words.
          const block = ancestors.findLast(n => n.type === 'BlockStatement');
          text = block?.body.flatMap(s => s.declarations || []).find(d => d.id.name === text.name)?.init;
        }
        const variants = text?.type === 'ConditionalExpression' ? [text.consequent, text.alternate] : [text];
        for (const variant of variants) {
          let found = false;
          if (variant) walk.simple(variant, { MemberExpression({ object, property, computed }) {
            if (object.name === 'FLAVOR' && !computed) { lessons.add(property.name); found = true; }
          } });
          if (!found) errors.push(`${file}:${call.loc.start.line} needs lesson words from its Field guide row`);
        }
      },
    });
  }
  for (const key of lessons) if (!rows.has(key)) errors.push(`put ${key} on its Field guide row in game/lessons.js`);
  const report = `every lesson has a Field guide row (${lessons.size} lesson keys)`;
  ok(lessons.size && !errors.length, report, errors.join('; '));
  return report;
};

if (require.main === module) {
  const { acorn, scripts } = require('./page-scripts.js')(__filename);
  module.exports(acorn, scripts);
}
