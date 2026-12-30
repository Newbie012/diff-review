# What the reviewer learned about the organization

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it.

## Decided, so don't report

- When a fix makes the same small change in several places, one test that fails without it is enough. Don't ask for a test of each place when all of them work (ts-safeql/safeql#898).
- Don't ask for a test of input that is too rare for users to give, such as a column name with `é$1` in it, even when the fix handles it (ts-safeql/safeql#902).
- When the description says that a missing part comes in the next PR, don't report it. Check it in that PR (ts-safeql/safeql#914).
- Don't ask for a changeset or release note about a bug that was never released. Check first whether a published version has it (ts-safeql/safeql#931).

## Worth checking

- When the promise is `null`, a test must compare the result itself: `find(x)?.type` gives `undefined` for both `null` and `undefined`, so it hides a wrong one. The same goes for `proof` (ts-safeql/safeql#938).
- When a guide describes how a tool behaves, compare each sentence with the tool's code. When it gives a limit and a way past it, read them together for each kind of PR, such as one from a fork: it must be clear what to do once the limit is reached (ts-safeql/safeql#933).
- When a change makes one check run in place of another, the release note and the description must say that the old one stops. "Now also runs" hides it. Try an input that only the old check reported, on both versions (ts-safeql/safeql#937).
- Before a finding says that no test needs a condition and offers to remove it, look for an input that gets a wrong result without it. When there is one, ask for that test only: removing the condition brought a new bug (ts-safeql/safeql#943).
