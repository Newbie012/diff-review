# What the reviewer learned about this repository

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it. The rules about the reviewer's code are in the memory of `Newbie012/review-engine`, where that code is now.

## Easy to get wrong

- The workflows run the code of `review-engine` with this repository's secrets, so both have to name the same full commit. When that commit changes, read what changed between the old and the new one, then run `pnpm run engine` and `pnpm check` (#5).
- An update of the engine can name a commit from before the change that the description promises, and `pnpm check` still passes. In a clone of `review-engine`, see that the new commit has each PR that the description links to. The branch can also be left over from the last update: compare `git merge-tree --write-tree` of `main` and the PR with the tree of `main`, because the diff on GitHub can show changes that `main` already has (#12).
- The description of an engine update can promise for every review what holds only for PRs from the same repository. Forks are reviewed by other jobs, in the engine's `review-fork.yml`: check each promise there too, and read "Good to know" and "Not tried" in the engine's PRs for exceptions that the description leaves out (#15).
- An engine update that protects or changes saved data, such as encrypted sessions, does nothing for what the old version already saved. Look at what is still in the Actions cache, and see that the description says what happens to it and for how long. A sentence under "Good to know" is enough (#17).
- The commit of the review that the description links to can differ from the one in the PR, such as after a squash. Find it under `referenced_workflows` of that run in GitHub's API, and compare the workflows, `actions/` and `src/` of both (#15).
- The version of Claude Code can come from `claude-code-action`, which the engine pins. To see which one reviews get, look for the version in `src/entrypoints/run.ts` of the action at that commit (#12).
- A new version of the engine can make a sentence in this repository's `README.md` or `AGENTS.md` untrue, such as how to get automatic reviews. Look at what changed in the engine's `docs/`, and compare it with both files. Reviews change at the merge and the dashboard only at the next deploy, so a new sentence should be true before and after it (#11).
- `get-engine.sh` has no tests, and `pnpm check` doesn't look at the versions. After a change to it, put a made-up `curl` first in the `PATH` and try a branch, a short commit, another commit, one with a comment after it and no version, in each of the two workflows in turn (#5).
- Only the `tsc` step of `pnpm check` compares `app.json` with what the server needs: the dry run of the deploy passes with a broken one. After a change to `check`, to `app.json` or to where the server starts, run `pnpm check` with `admins` misspelled and without `site`, and see that it fails (#6).
- To see if a move or a new version changes the server, run `wrangler deploy --dry-run --outdir` in a copy of `base/` and of `pr/`, each with its own engine, and compare the two `cloudflare.js` (#6).
