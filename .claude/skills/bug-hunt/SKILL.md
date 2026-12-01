---
name: bug-hunt
description: Find the real cause of a bug before changing code. Use when something is broken, a test fails, an error appears, or behavior is "weird" and the cause isn't obvious.
---

# Bug hunt

Never patch a symptom. Follow these steps in order and show your evidence at each one.

1. **Reproduce.** Find the smallest input or command that triggers the bug. Write it down. If you can't
   reproduce it, say so and ask for more detail; don't guess.
2. **Read the error.** Quote the exact error line and the top of the stack trace that's in this project's code.
3. **Hypothesize.** List up to three possible causes, most likely first, each with what evidence would prove
   or rule it out.
4. **Test the hypotheses.** Add a log line, run a smaller case, or read the code path. Rule causes out one at a
   time. Remove temporary logging afterwards.
5. **Write a failing test** that captures the bug. Run it and show it fails.
6. **Fix the cause**, with the smallest change. Run the new test and the full suite. Show both pass.
7. **Report**: cause in one sentence, the fix, and the test that now guards it.

If three fixes in a row fail, stop and question the assumption underneath them instead of trying a fourth.
