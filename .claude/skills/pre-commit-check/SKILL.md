---
name: pre-commit-check
description: Gate every commit. Use before running git commit, when the user says "commit", "ship it", or "we're done". Runs tests, scans for secrets and reviews the diff; any failure blocks the commit.
---

# Pre-commit check

Run each gate in order. Report PASS or FAIL for each. Any FAIL blocks the commit: fix it or tell the user why.

1. **Tests**: run the project's test command from CLAUDE.md. Show the summary line.
2. **Secrets**: search the staged diff for keys and tokens:
   `git diff --cached | grep -nE "(api[_-]?key|secret|token|password)\s*[:=]|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}"`
   Any hit is a FAIL until proven to be a placeholder.
3. **Stray files**: `git status --short` must not include `.env`, build output, logs or editor folders.
4. **Diff review**: read `git diff --cached`. Flag debug prints, commented-out code, TODOs added in this
   change, and anything unrelated to the task.
5. **Message**: write a commit message whose first line says what changed and why, under 72 characters.

Only after every gate passes, run the commit.
