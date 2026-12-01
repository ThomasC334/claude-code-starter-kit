#!/usr/bin/env node
// PreToolUse hook: stops Claude from writing an API key or token into any file.
// Claude Code sends the tool call as JSON on stdin. Exit code 2 blocks the call and shows
// the message on stderr to Claude, which then fixes its approach (e.g. uses an env variable).
const PATTERNS = [
  [/sk-ant-[A-Za-z0-9_-]{20,}/, 'Anthropic API key'],
  [/sk-(proj-)?[A-Za-z0-9_-]{20,}/, 'OpenAI-style API key'],
  [/gh[pousr]_[A-Za-z0-9]{30,}/, 'GitHub token'],
  [/AKIA[0-9A-Z]{16}/, 'AWS access key'],
  [/xox[bpas]-[A-Za-z0-9-]{10,}/, 'Slack token'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
];

function findSecret(text) {
  for (const [re, label] of PATTERNS) if (re.test(text)) return label;
  return null;
}

function check(event) {
  const input = (event && event.tool_input) || {};
  const text = [input.content, input.new_string, ...(input.edits || []).map((e) => e.new_string)]
    .filter((t) => typeof t === 'string')
    .join('\n');
  const found = findSecret(text);
  if (!found) return { block: false };
  return {
    block: true,
    message: `Blocked: this ${event.tool_name || 'edit'} to ${input.file_path || 'a file'} contains what looks like ${/^[aeiou]/i.test(found) ? 'an' : 'a'} ${found}. ` +
      'Read it from an environment variable or .env instead, and never commit it.',
  };
}

module.exports = { findSecret, check };

if (require.main === module) {
  let raw = '';
  process.stdin.on('data', (c) => (raw += c));
  process.stdin.on('end', () => {
    let event;
    try {
      event = JSON.parse(raw || '{}');
    } catch {
      process.exit(0); // never break Claude on unexpected input
    }
    const r = check(event);
    if (r.block) {
      process.stderr.write(r.message + '\n');
      process.exit(2);
    }
    process.exit(0);
  });
}
