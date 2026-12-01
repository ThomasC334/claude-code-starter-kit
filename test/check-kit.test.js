const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { parseFrontmatter, checkProject } = require('../scripts/check-kit');

function tmpProject(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'kit-'));
  for (const [rel, body] of Object.entries(files)) {
    const p = path.join(root, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, body);
  }
  return root;
}

const goodSkill = '---\nname: demo\ndescription: Does a thing. Use when asked to demo.\n---\n# Demo\n';

test('this kit itself passes', () => {
  assert.deepEqual(checkProject(path.join(__dirname, '..')), []);
});

test('frontmatter parses, including CRLF files', () => {
  assert.equal(parseFrontmatter(goodSkill).name, 'demo');
  assert.equal(parseFrontmatter(goodSkill.replace(/\n/g, '\r\n')).name, 'demo');
  assert.equal(parseFrontmatter('# no frontmatter'), null);
});

test('good skill passes', () => {
  assert.deepEqual(checkProject(tmpProject({ '.claude/skills/demo/SKILL.md': goodSkill })), []);
});

test('name must match folder', () => {
  const p = checkProject(tmpProject({ '.claude/skills/other/SKILL.md': goodSkill }));
  assert.match(p.join(), /does not match folder/);
});

test('description must say when to use it', () => {
  const p = checkProject(tmpProject({ '.claude/skills/demo/SKILL.md': '---\nname: demo\ndescription: Does a thing.\n---\n' }));
  assert.match(p.join(), /should say when to use it/);
});

test('missing SKILL.md is reported', () => {
  const p = checkProject(tmpProject({ '.claude/skills/empty/notes.txt': 'x' }));
  assert.match(p.join(), /missing SKILL\.md/);
});

test('broken JSON config is reported', () => {
  const p = checkProject(tmpProject({ '.mcp.json': '{ "mcpServers": ' }));
  assert.match(p.join(), /\.mcp\.json: invalid JSON/);
});

test('real-looking secrets are caught, env placeholders are not', () => {
  const fake = 'sk-' + 'a'.repeat(30);
  assert.match(checkProject(tmpProject({ 'config.js': `const key = "${fake}";` })).join(), /looks like a real secret/);
  assert.deepEqual(checkProject(tmpProject({ '.mcp.json': '{"h":"Bearer ${GITHUB_TOKEN}"}' })), []);
});

test('hook pointing at a missing file is reported', () => {
  const settings = JSON.stringify({ hooks: { PreToolUse: [{ matcher: 'Write', hooks: [{ type: 'command', command: 'node .claude/hooks/nope.js' }] }] } });
  const p = checkProject(tmpProject({ '.claude/settings.json': settings }));
  assert.match(p.join(), /hooks\.PreToolUse: \.claude\/hooks\/nope\.js not found/);
});
