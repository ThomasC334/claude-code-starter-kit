---
name: plan-first
description: Write a short plan and get approval before making any change that touches more than one file, changes behavior users see, or alters data. Use when asked to add a feature, refactor, migrate, or fix a bug whose cause isn't obvious.
---

# Plan first

Before editing, reply with a plan in this shape and wait for a yes:

1. **Goal**: one sentence, in the user's words.
2. **Files**: each file you'll change or create, with one line on why.
3. **Risks**: what could break, and how you'll check it didn't.
4. **Test**: the test you'll add or run that proves it works.

Keep the plan under 15 lines. If the user says "just do it", skip the wait but still list the files you changed
at the end.

Small, obvious, single-file fixes (a typo, a wrong constant) don't need a plan.
