const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const source = fs.readFileSync(path.join(__dirname, '../src/taxonomySelection.ts'), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const output = { exports: {} };
new Function('exports', 'module', compiled)(output.exports, output);
const { reconcileTaxonomySelection: reconcile } = output.exports;

test('old pattern selections are removed for a post type without taxonomies', () => {
  assert.deepEqual(reconcile([], [{ taxonomy: 'platform', term: { id: 1 } }], ['platform', 'kind']), { choiceItems: [], dispTaxonomies: [] });
});
test('registered taxonomy selections survive, including terms outside a fetched page', () => {
  const terms = [{ taxonomy: 'platform', term: { id: 9999 } }, { taxonomy: 'kind', term: { id: 2 } }];
  assert.deepEqual(reconcile([{ slug: 'platform', terms: [] }], terms, ['platform', 'kind']), { choiceItems: [terms[0]], dispTaxonomies: ['platform'] });
});
test('unavailable or malformed responses must not clear saved selections', () => {
  for (const response of [undefined, null, {}, [null], [{}], [{ slug: '' }]]) {
    assert.equal(reconcile(response, [], ['platform']), null);
  }
});
test('input arrays are never mutated and valid selections are preserved', () => {
  const term = Object.freeze({ taxonomy: 'kind', term: { id: 2 } });
  const choices = Object.freeze([term]);
  const display = Object.freeze(['kind']);
  const result = reconcile([{ slug: 'kind' }], choices, display);
  assert.deepEqual(result, { choiceItems: [term], dispTaxonomies: ['kind'] });
  assert.equal(choices[0], term);
  assert.deepEqual(display, ['kind']);
});
