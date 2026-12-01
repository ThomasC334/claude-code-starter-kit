# Project rules for Claude Code

<!-- Template: replace everything in <angle brackets>, delete what doesn't apply. Keep this file short:
     Claude reads it at the start of every session, so every line costs context. -->

## What this project is

<One or two sentences: what the app does and who uses it.>

## Commands

| Task | Command |
|---|---|
| Install | `<npm install>` |
| Run locally | `<npm run dev>` |
| Test (run before saying anything is done) | `<npm test>` |
| Lint / format | `<npm run lint>` |

## Code map

- `<src/app/>` <pages and routes>
- `<src/lib/>` <shared logic; put new helpers here>
- `<tests/>` <tests mirror the src folders>

## Rules

- Run the tests after every change. Never claim something works without showing the test output.
- Make the smallest change that solves the task. Don't refactor code you weren't asked to touch.
- Never put API keys, passwords or tokens in code. Use `.env` (already git-ignored).
- Ask before: deleting files, changing the database schema, adding a dependency, or pushing to `main`.
- Match the existing style in the file you're editing.

## Skills in this repo

- `plan-first`: write a short plan and get a yes before any change bigger than one file.
- `pre-commit-check`: tests, secrets scan and diff review before every commit.
- `explain-for-client`: turn a technical change into a plain-English update for a non-technical reader.
- `bug-hunt`: reproduce, find the real cause, failing test first, then fix.
- `write-tests`: edge-case tests that catch real breakage.

## Hooks

- `block-secrets` (PreToolUse on Write/Edit): blocks any file write containing an API key, token or private key.
