# What the reviewer learned

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it. `~7` is PR 7 of the private repository where the code was first, and `diff-review#1` one of `ts-safeql/diff-review`, where it was after that.

## Decided, so don't report

- A PR from a fork gets its first review by itself when its author is an admin or a developer, and either opted in or the repository reviews every PR. Later pushes to a fork need someone to ask (~7, ~20).
- Nothing is learned from a merged PR from a fork (~7).
- When someone who can't start reviews added the label, the button gives one review, and later pushes wait for the button too (~16, ~19).
- A PR that the reviewer labeled itself after a tag, a click on `Review` or by itself, keeps its reviews when that person loses access later. It ends when someone takes the label off or it pauses (~19, ~20).
- Someone who can edit the memory of a repository sees all of it, also a rule that names a repository they can't open (~16).
- With `rings`, a 3 and a 4 are both yellow (~42).
- After a rename of the app, its old name should be gone everywhere, also in `metrics/`. For open PRs, steps in the description are enough, without code for the old name (~48).
- A wrong number of tests in the description is a line in `checked`, not a finding (~23).
- A repository that only the text of a memory names may be shown without its owner, also when another one has the same name (diff-review#3).

## Easy to get wrong

- There are two kinds of home: one with a copy of the engine, and one that calls the workflows of another repository. Check each change to a workflow, a script or a doc for both, and read "this repository" and "the copy" in the docs with both in mind (#2).
- `metrics.yml` commits and pulls in the home's own checkout, so a step that changes or replaces tracked files can stop the push. After a change to its steps, run them in a throwaway git repository with the same engine copy, an older one and none, and once with a new commit on the remote (#2).
- A `schedule` in a called workflow starts nothing in the home. When a workflow gets a new trigger, input or secret, compare it with the example and the text in `engine/docs/set-up.md` for a home without the code (#2).
- `review/`, `settings/`, `server/`, `sync/` and `dashboard/` below are in `engine/src/`. `test/`, `docs/`, `.agents/`, `GLOSSARY.md` and the long `AGENTS.md` are in `engine/` (~37, ~38).
- `shell: bash` in a workflow or in `prepare/` stops at the first command that fails, also inside `{ … } &`, and without `context/prepared.txt` a review keeps waiting. Run such a step with `bash --noprofile --norc -eo pipefail` and let each command fail in turn (~38).
- A job that runs code from a fork must not reach or read anything of this repository. Look at the cache, which holds earlier sessions, artifacts and tokens too (~7).
- Outside forks, Claude has Bash, so a file left out of the checkout isn't out of reach. When a change should hide something, also try `git show HEAD:<file>`, and look at what each token can read (~21).
- The server sends a tag as `reply` when the PR has the label, and adds the label when it doesn't. `review/start.ts` finds out if the PR is from a fork. Try each trigger (`review`, `again`, `reply`, `learn`) with and without the label and an earlier review, and from a fork (~7, ~16).
- `review/start.ts` also looks at who added the label, and a run that it skips says nothing on the PR. Try a label from each kind of person, and after they lost access (~16, ~19).
- `accounts` in `app.json` lets one home review repositories of several owners, so a name without its owner can mean two of them. The server opens the home and the reviewed repository each with its own access. Try the same name twice, an owner that isn't listed, and one that suspended the app (diff-review#3).
- `name` in `app.json` is also the tag, the label, the status and the start of the main comment, and GitHub keeps the old name of a label in the `labeled` events. After a rename, an open PR needs the new start, and its label taken off and added again (~48).
- A run has several jobs. What the first job reads can be older than what a later job reads. Try a comment or a push between two jobs (~19).
- A run resumes the PR's last session from the cache, and no test covers this. When a run is repeated or needs newer data, check in `review.yml` what Claude still has from before (~39).
- The tests don't run the workflow files or `engine/actions/`. After a change there, follow each input and output through `review.yml`, `review-fork.yml` and `read-pull`, and run changed shell or `jq` lines on `context/` (~19, ~21).
- When a job or Claude gets more or less access, check every sentence about it, for forks too, and in unchanged files, such as the `description` in `engine/actions/*/action.yml` (~21).
- `review/instructions.md` is behaviour too. Look for sentences that disagree on one case, or leave out a role (~19).
- The README, `docs/` and the texts in `dashboard/components/` say who can start a review and when. Compare them with `server/is-allowed.ts`, `server/trigger.ts` and `review/start.ts` when one changes, for each kind of PR and author (~7, ~20, ~33).
- A role follows from access on GitHub, unless an admin chose one in `settings.json`, for every repository or for one. So "write access" alone is wrong in a doc or a check. Try a role above and below the access, and no access, on the dashboard, the button, labels, tags, replies and opt-in (diff-review#2).
- An approval belongs to a GitHub account, so its `id` decides and the saved `login` can be old. Try a renamed person (~9).
- Without approval, an old session gets a 401 under `/api`, but a 302 to the sign-in from the button (`/again`). Try both with a stranger, a lost approval and a viewer (~22).
- What the server sends to someone who isn't an admin must not name a repository they can't open, also not in free text, such as a contributor's memory. See `server/filter-memories.ts` (~16, ~33).
- Data can look full when nothing is left: a memory whose rules are all hidden still has its headings, and a cleared one has a line break. Try missing and emptied data (~17, ~44).
- The server sets `usage` to `null` for a repository whose cost a person can't see, so a sum can be only a part. Try each total with both kinds of repository (~31).
- Not every run with a score is a review: a PR that is too big gets a 1 with the mode `rejected`, and a `reply` saves the score again. `outcome` is added up over all runs, so a repeated run can count it twice. Try each kind of run, also failed and older ones. `engine` is the hash of `engine/` alone: a new prompt, model or Claude action in a workflow keeps it (~31, ~39, ~41).
- `dashboard/components/shell.tsx` is around every page, also Settings and Memory. Try each as an admin, a viewer and someone without a repository (~17).
- `test/dashboard/` opens the real pages in jsdom. Prove a bug there. For layout or the security policy, build the pages, start `server/node.ts` and open it in `chromium --headless` (~17, ~23, ~42).
- Comments load `pictures` from `app.json`, or with `rings` and no address, from the home repository, which not every reader can open. Without `rings`, the policy in `server/server.ts` blocks a redirect to another host. Try both, with and without `rings` and an address (~42, ~51, ~53).
- Old comments keep loading their pictures, and a sync brings none to another home's `pictures`. Try new comments with old pictures, and the other way round. Words drawn in a picture must be in its `alt` too (~52).
- `listAllPulls` in `dashboard/lib/pulls.ts` feeds the PR page, the overview, the PR sheet and the search. Try a change in all four (~23).
- The dashboard loads all runs, so code that goes through them for each row or name is slow, above all in the search. It should run once per load. A repository can be in only one of `repositories`, `runs` and `activeRuns` (diff-review#3).
- The fakes in `test/fakes/` can answer without looking at what they were asked, which hides a wrong path, query or argument. Break each part of a changed request, `gh` call or check of an answer, and see that a test fails (~28, ~34, ~40, diff-review#3).
- `test/server/` runs twice: on Node as `server`, and in Cloudflare's simulator as `cloudflare`. Run both after a change there, the second in a copy in `$TMPDIR`, because the review's sandbox breaks it. Neither covers `server/node.ts` or `cloudflare.ts` (~23, ~32).
- Cloudflare does things that the Node server doesn't, such as `cache-control` on the pages. After a change to pages, headers, start or stop, compare `wrangler dev` with `server/node.ts`, and stop the Node server with idle and busy connections open (~27).
- A review can't build the `Dockerfile`, so follow its steps in a copy of `engine/` (~27, ~34, ~43).
- `sync/` must not lose or mix up work in a home repository. Try an edit on the main branch and in the open PR, with a leftover `update-reviewer` branch, and let each step fail and run it again. Try a file `müller.ts` too: without `-z`, git writes such names as codes (~40).
- `docs/set-up.md` has the steps of `pnpm run setup` by hand, so compare both when either changes. Try setup in a copy with a made-up `gh` and `fetch`: let each step fail and run it again (~27, ~34).
- `settings/paths.ts` has the paths of the data, but the workflows, the text that tells Claude where its memory is, and the import in `cloudflare.ts` spell them out. When a path changes, check all of these (~28).
- `GLOSSARY.md` has a "Don't say" column. A new word must be added, also for a type, a function or a file, and an existing word must cover its new use (~16, ~21, ~27, ~29, ~31, ~50).
- `.agents/docs/testing.md` says where each folder of tests runs, and `AGENTS.md` lists the test projects. Compare both with `vitest.config.ts` when it changes (~23, ~32).
- A change to `settings.json` that changes nothing still succeeds. Check that an API route that removes something refuses when it isn't there (~9).
- `{}` is a valid change of settings, and removes all settings of a repository. Hono's `validator("json")` passes `{}` on when a request isn't sent as JSON, so a route that reads a body must use `checkBody` in `server/api.ts`. Try another content type (~11).
- A home's `settings.json` can miss any setting, so read one with `findSettings` (diff-review#1).
- `review/file-patterns.ts` reads the patterns of `.gitignore` and `.gitattributes` itself. After a change, compare it with `git check-ignore --no-index` and `git check-attr`. `!` in lists and `[[:alpha:]]` may differ (diff-review#1).
- An object can carry more than its type says, such as the `aud` and `exp` of a session, and `settings.json` keeps it all. After a save, compare the whole file, because `toMatchObject` hides extra fields (~20).
