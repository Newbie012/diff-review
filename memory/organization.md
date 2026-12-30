# What the reviewer learned about the organization

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it.

## Decided, so don't report

- When a fix makes the same small change in several places, one test that fails without it is enough. Don't ask for a test of each place when all of them work (ts-safeql/safeql#898).
- Don't ask for a test of input that is too rare for users to give, such as a column name with `é$1` in it, even when the fix handles it (ts-safeql/safeql#902).
- When the description says that a missing part comes in the next PR, don't report it. Check it in that PR (ts-safeql/safeql#914).
- Don't ask for a changeset or release note about a bug that was never released. Check first whether a published version has it (ts-safeql/safeql#931).
