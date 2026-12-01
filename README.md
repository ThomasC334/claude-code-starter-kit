<p align="center"><img src="docs/banner.png" alt="Claude Code, set up right" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Claude%20Code-ready-F2A93B?style=flat-square" alt="Claude Code ready">
  <img src="https://img.shields.io/badge/skills-5-67E8F9?style=flat-square" alt="5 skills">
  <img src="https://img.shields.io/badge/hooks-secret%20blocker-F87171?style=flat-square" alt="secret blocker hook">
  <img src="https://img.shields.io/badge/tests-14%20passing-4ADE80?style=flat-square" alt="14 tests passing">
  <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="MIT">
</p>

> Out of the box, Claude Code is a brilliant new hire with no onboarding. It doesn't know your commands, your rules,
> or that it should **never** paste an API key into `config.js`.
>
> This kit is the onboarding. Copy four things into your project and Claude starts working like a careful senior dev:
> plans before big changes, tests before "done", and physically can't commit your secrets.

---

## 🛡️ The headline feature: it blocks leaked keys

A `PreToolUse` hook checks every file Claude writes. Spot a key, and the write never happens:

<p align="center"><img src="docs/hook-and-checker.png" alt="Hook blocking an API key, checker passing" width="90%"></p>

```mermaid
sequenceDiagram
    participant C as 🤖 Claude
    participant H as 🛡️ block-secrets hook
    participant F as 📄 Your file
    C->>H: Write src/config.js ("sk-ant-...")
    H-->>C: ❌ Blocked (exit 2): use an env variable
    C->>H: Write src/config.js (process.env.API_KEY)
    H->>F: ✅ Allowed
```

Catches Anthropic, OpenAI, GitHub, AWS and Slack keys plus private keys, and never breaks Claude on odd input.

## 🧰 What's inside

| | File | What it does |
|---|---|---|
| 📄 | `CLAUDE.md` | Your project's rules: commands, code map, guardrails. Short on purpose, because Claude reads it every session |
| ⚙️ | `.claude/settings.json` | Tests and git reads run freely · push and install ask first · `.env` and `rm -rf` are blocked |
| 🛡️ | `.claude/hooks/block-secrets.js` | The key blocker above |
| 🔌 | `.mcp.json` | GitHub (remote) and Playwright (real browser testing) servers |
| ✅ | `scripts/check-kit.js` | Validates skills, hooks and config, and scans for secrets |

## 🧠 Five skills, each with a clear job

| Skill | Kicks in when… | What Claude does |
|---|---|---|
| 🗺️ `plan-first` | a change touches more than one file | Writes a 4-part plan and waits for your yes |
| 🐛 `bug-hunt` | something's broken and the cause isn't obvious | Reproduce → hypothesize → failing test → fix. No symptom patches |
| 🧪 `write-tests` | you ask for tests | Edge cases first: empty, huge, emoji, network down |
| 🚦 `pre-commit-check` | you say "commit" or "ship it" | Tests, secrets scan, stray files, diff review. Any fail blocks |
| 💬 `explain-for-client` | you need an update for a non-techie | Results, not jargon, under 150 words |

Every skill's description says **when** to use it, so Claude picks the right one without being told. The checker
enforces that rule.

## 🚀 Install in 60 seconds

```bash
# from your project folder
cp -r path/to/claude-code-starter-kit/{CLAUDE.md,.claude,.mcp.json} .
node path/to/claude-code-starter-kit/scripts/check-kit.js .
# PASS: skills, hooks, config files and secrets scan
```

Then fill in the `<angle brackets>` in `CLAUDE.md` and set `GITHUB_TOKEN` in your environment (never in a file)
if you want the GitHub server.

<details>
<summary><b>🤔 Why these choices?</b></summary>

- **Short `CLAUDE.md`**: it's loaded into every session, so every line costs context. Rules live there; procedures
  live in skills that load only when needed.
- **Permissions by risk**: reading and testing never interrupt you. Anything that leaves your machine asks first.
  Anything destructive is denied outright.
- **Hooks over instructions**: "never commit secrets" in a prompt is a request. A hook is a guarantee.
- **A checker**: skills and hooks fail silently when misconfigured. One command tells you everything is wired.
</details>

## 🧪 Tested

```bash
npm test   # 14 tests
```

The hook is tested end to end as a real process: keys blocked with exit code 2, Edit and MultiEdit covered, env
placeholders allowed, garbage input ignored. The checker is tested on good and broken skills, Windows line endings,
broken JSON, missing hook files, fake keys, and on this kit itself.

---

<p align="center">
<b>Want this set up for your team?</b><br>
Made by <b>Scout Studios</b> with Claude Code. I set up Claude Code for teams: project rules,<br>
MCP servers connected to your tools, and custom skills for how you actually work.<br>
<b>Find Scout Studios on Upwork or Fiverr.</b>
</p>

<p align="center"><sub>MIT licensed</sub></p>
