---
name: write-tests
description: Write useful tests for existing or new code. Use when asked to add tests, raise coverage, or before refactoring code that has none.
---

# Write tests

Good tests catch real breakage and survive harmless refactors.

1. **Find the contract.** Read the function or endpoint and list what it promises: inputs, outputs, errors.
2. **Pick cases from the edges, not the middle:**
   - the normal case (one test is enough)
   - empty, missing and malformed input
   - boundaries: zero, one, the maximum, just over the maximum
   - non-English text, emoji and very long strings where text is involved
   - what happens when a dependency fails (network down, file missing, timeout)
3. **One behavior per test**, named as a sentence: `rejects an email without a domain`.
4. **Test behavior, not internals.** Assert on outputs and visible effects, never on private variables or
   call order unless that order is the contract.
5. **Use the project's existing framework and style.** Don't add a new test library.
6. **Run them.** Show the output. A test you never saw fail proves nothing: break the code briefly to confirm
   each new test can fail, then restore it.
