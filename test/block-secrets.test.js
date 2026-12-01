const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { check } = require('../.claude/hooks/block-secrets');

const HOOK = path.join(__dirname, '..', '.claude', 'hooks', 'block-secrets.js');
// Built at runtime so this test file never contains a real-looking key itself.
const fakeKey = 'sk-ant-' + 'x'.repeat(40);
const fakeGh = 'ghp_' + 'A'.repeat(36);

const run = (event) => spawnSync(process.execPath, [HOOK], { input: JSON.stringify(event), encoding: 'utf8' });

test('Write with an API key is blocked with exit code 2', () => {
  const r = run({ tool_name: 'Write', tool_input: { file_path: 'config.js', content: `const k = "${fakeKey}";` } });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Anthropic API key/);
  assert.match(r.stderr, /environment variable/);
});

test('Edit and MultiEdit are checked too', () => {
  assert.equal(check({ tool_name: 'Edit', tool_input: { new_string: fakeGh } }).block, true);
  assert.equal(check({ tool_name: 'MultiEdit', tool_input: { edits: [{ new_string: 'ok' }, { new_string: fakeGh }] } }).block, true);
});

test('normal code and env placeholders pass with exit code 0', () => {
  const r = run({ tool_name: 'Write', tool_input: { file_path: 'a.js', content: 'const k = process.env.ANTHROPIC_API_KEY;' } });
  assert.equal(r.status, 0);
  assert.equal(r.stderr, '');
});

test('private keys are blocked', () => {
  assert.equal(check({ tool_input: { content: '-----BEGIN RSA PRIVATE KEY-----\nabc' } }).block, true);
});

test('garbage input never breaks Claude', () => {
  const r = spawnSync(process.execPath, [HOOK], { input: 'not json', encoding: 'utf8' });
  assert.equal(r.status, 0);
});
