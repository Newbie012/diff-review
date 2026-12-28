# What the reviewer learned about this repository

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it. The rules about the reviewer's code are in the memory of `Newbie012/review-engine`, where that code is now.

## Easy to get wrong

- The workflows run the code of `review-engine` with this repository's secrets, so both have to name the same full commit. When that commit changes, read what changed between the old and the new one, then run `pnpm run engine` and `pnpm check` (#5).
- `get-engine.sh` has no tests, and `pnpm check` doesn't look at the versions. After a change to it, put a made-up `curl` first in the `PATH` and try a branch, a short commit, another commit, one with a comment after it and no version, in each of the two workflows in turn (#5).
