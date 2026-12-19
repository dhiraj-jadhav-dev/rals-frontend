const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');
const file = require('node:path').join(__dirname, '..', 'src', 'app', 'features', 'checkout', 'checkout-attempt.ts');
const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const compiled = new Module(file, module); compiled._compile(source, file);
const { getCheckoutKey } = compiled.exports;

test('network retries reuse an attempt key and changed checkout creates a new key', () => {
  const data = new Map();
  const storage = { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: k => data.delete(k) };
  let sequence = 0; const create = () => `attempt-${++sequence}`;
  assert.equal(getCheckoutKey(storage, 'same-payload', create), 'attempt-1');
  assert.equal(getCheckoutKey(storage, 'same-payload', create), 'attempt-1');
  assert.equal(getCheckoutKey(storage, 'changed-payload', create), 'attempt-2');
  storage.removeItem('rals_checkout_attempt');
  assert.equal(getCheckoutKey(storage, 'changed-payload', create), 'attempt-3');
});
