# Claude Code Starter Kit

A ready-to-copy Claude Code setup for a real project: rules Claude follows, safe permissions, useful MCP
servers and three practical skills, plus a checker that catches broken skills and leaked keys.

## What's inside

```
CLAUDE.md                     Project rules template: commands, code map, guardrails
.claude/settings.json         Permissions: auto-allow tests and git reads, ask before push/install, block .env and rm -rf
.claude/skills/
  plan-first/                 Short plan + approval before multi-file changes
  pre-commit-check/           Tests, secrets scan, stray files and diff review before every commit
  explain-for-client/         Turns technical work into a plain-English update
.mcp.json                     GitHub (remote) and Playwright (browser testing) MCP servers
scripts/check-kit.js          Validates skills, JSON config and scans for secrets
```

## Use it

1. Copy `CLAUDE.md`, `.claude/` and `.mcp.json` into your project.
2. Fill in the `<angle bracket>` parts of `CLAUDE.md`: your commands and folders.
3. Set `GITHUB_TOKEN` in your environment (never in the file) if you want the GitHub MCP server.
4. Run the checker:

```bash
node scripts/check-kit.js /path/to/your/project
# PASS: skills, config files and secrets scan
```

## Why these choices

- **Short CLAUDE.md.** Claude reads it every session, so every line costs context. Commands and guardrails
  only; details live in skills that load when needed.
- **Permissions by risk.** Reading and testing never need a prompt. Pushing and installing ask. Secrets and
  destructive commands are denied outright.
- **Skills with clear triggers.** Each description says *when* to use it, so Claude picks the right one
  without being told. The checker enforces this.

## Tested

```bash
npm test   # 8 tests
```

The checker is tested on good skills, mismatched names, missing descriptions and SKILL.md files, Windows line
endings, broken JSON, real-looking API keys and `${ENV}` placeholders, and on this kit itself.

## Want this set up for your team?

Made by **Scout Studios** with Claude Code. I set up Claude Code for teams: project rules, MCP servers
connected to your tools, and custom skills for your workflow. Find Scout Studios on Upwork or Fiverr.

## License

MIT
