// Validates a Claude Code setup: skill frontmatter, JSON config files and secrets.
// Usage: node scripts/check-kit.js [project-dir]   (exit code 1 on any problem)
const fs = require('node:fs');
const path = require('node:path');

const SECRET_RE = /(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|xox[bp]-[A-Za-z0-9-]{10,})/;

function parseFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([a-z-]+):\s*(.*)$/.exec(line);
    if (kv) out[kv[1]] = kv[2].trim();
  }
  return out;
}

function checkSkill(dir) {
  const problems = [];
  const file = path.join(dir, 'SKILL.md');
  if (!fs.existsSync(file)) return [`${dir}: missing SKILL.md`];
  const fm = parseFrontmatter(fs.readFileSync(file, 'utf8'));
  const folder = path.basename(dir);
  if (!fm) return [`${folder}: SKILL.md has no frontmatter`];
  if (!fm.name) problems.push(`${folder}: frontmatter missing name`);
  else if (fm.name !== folder) problems.push(`${folder}: name "${fm.name}" does not match folder`);
  if (!/^[a-z0-9-]+$/.test(fm.name || '')) problems.push(`${folder}: name must be lowercase letters, digits, hyphens`);
  if (!fm.description) problems.push(`${folder}: frontmatter missing description`);
  else if (!/\buse (when|before|for)\b/i.test(fm.description)) problems.push(`${folder}: description should say when to use it`);
  return problems;
}

/** Every hook command of the form `node <file>` must point at a file that exists. */
function checkHooks(root) {
  const p = path.join(root, '.claude', 'settings.json');
  if (!fs.existsSync(p)) return [];
  let settings;
  try {
    settings = JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return []; // reported by the JSON check
  }
  const problems = [];
  for (const [event, groups] of Object.entries(settings.hooks || {})) {
    for (const g of groups) {
      for (const h of g.hooks || []) {
        const m = /^node\s+(\S+)/.exec(h.command || '');
        if (m && !fs.existsSync(path.join(root, m[1]))) problems.push(`hooks.${event}: ${m[1]} not found`);
      }
    }
  }
  return problems;
}

function walk(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, files);
    else files.push(p);
  }
  return files;
}

function checkProject(root) {
  const problems = [];
  const skillsDir = path.join(root, '.claude', 'skills');
  if (fs.existsSync(skillsDir)) {
    for (const e of fs.readdirSync(skillsDir, { withFileTypes: true })) {
      if (e.isDirectory()) problems.push(...checkSkill(path.join(skillsDir, e.name)));
    }
  }
  for (const rel of ['.mcp.json', path.join('.claude', 'settings.json')]) {
    const p = path.join(root, rel);
    if (!fs.existsSync(p)) continue;
    try {
      JSON.parse(fs.readFileSync(p, 'utf8'));
    } catch (e) {
      problems.push(`${rel}: invalid JSON (${e.message})`);
    }
  }
  problems.push(...checkHooks(root));
  for (const f of walk(root)) {
    if (/\.(png|jpg|gif|ico)$/i.test(f)) continue;
    if (SECRET_RE.test(fs.readFileSync(f, 'utf8'))) problems.push(`${path.relative(root, f)}: looks like a real secret`);
  }
  return problems;
}

module.exports = { parseFrontmatter, checkSkill, checkHooks, checkProject };

if (require.main === module) {
  const root = path.resolve(process.argv[2] || '.');
  const problems = checkProject(root);
  if (problems.length) {
    console.log(problems.map((p) => 'FAIL ' + p).join('\n'));
    process.exit(1);
  }
  console.log('PASS: skills, hooks, config files and secrets scan');
}
