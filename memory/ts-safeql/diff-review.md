# What the reviewer learned

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it. `~7` is PR 7 of the private repository before this one.

## Decided, so don't report

- A PR from a fork gets its first review by itself when its author is an admin or a developer, and either opted in or the repository reviews every PR. Later pushes to a fork need someone to ask (~7, ~20).
- Nothing is learned from a merged PR from a fork (~7).
- When someone who can't start reviews added the label, the button gives one review, and later pushes wait for the button too (~16, ~19).
- A PR that the reviewer labeled itself after a tag, a click on `Review` or by itself, keeps its reviews when that person loses access later. It ends when someone takes the label off or it pauses (~19, ~20).
- Someone who can edit the memory of a repository sees all of it, also a rule that names a repository they can't open (~16).
- With `rings`, a 3 and a 4 are both yellow, and only a 5 is green (~42).
- After a rename of the app, its old name should be gone everywhere, also in `metrics/`. For open PRs, steps in the description are enough, without code that knows the old name (~48).
- A wrong number of tests in the description is a line in `checked`, not a finding (~23).

## Easy to get wrong

- `review/`, `settings/`, `server/`, `sync/` and `dashboard/` below are in `engine/src/`. `test/`, `docs/`, `.agents/`, `GLOSSARY.md` and the long `AGENTS.md` are in `engine/` (~37, ~38).
- `shell: bash` in a workflow or in `prepare/` stops at the first command that fails, also inside `{ … } &`, and without `context/prepared.txt` a review keeps waiting. Run such a step with `bash --noprofile --norc -eo pipefail` and let each command fail in turn (~38).
- A job that runs code from a fork must not reach or read anything of this repository. The cache holds sessions of earlier reviews, so look at the cache, artifacts and tokens too (~7).
- Outside forks, Claude has Bash, so a file left out of the checkout isn't out of reach. When a change should hide something, also try `git show HEAD:<file>`, and look at what each token can read (~21).
- The server sends a tag as `reply` when the PR has the label, and adds the label when it doesn't. A comment event doesn't say if the PR is from a fork, so `review/start.ts` decides that. Try each trigger (`review`, `again`, `reply`, `learn`) with and without the label and an earlier review, and from a fork (~7, ~16).
- `review/start.ts` also looks at who added the label, and a run that it skips says nothing on the PR. Try a label from an admin, the reviewer, a developer and a stranger, and after they lost access (~16, ~19).
- `name` in `app.json` is also the tag, the label, the status and the start of the main comment, and GitHub keeps the old name of a label in the `labeled` events. After a rename, an open PR needs the new start, and its label taken off and added again. The PR of the rename needs the new start too, or its `learn` run skips (~48).
- A run has several jobs. What the first job reads, such as who may decide, can be older than what a later job reads. Try a comment or a push between two jobs, and check with `review/find-answer.ts` that a comment nobody handled still gets its own run (~19).
- A run resumes the PR's last session from the cache, with its old memory and answer, and no test covers this. When a run is repeated or needs newer data, check in `review.yml` what Claude still has from before (~39).
- The tests don't run the workflow files or `engine/actions/`. After a change there, follow each input and output through `review.yml`, `review-fork.yml` and `read-pull`, and run changed shell or `jq` lines on `context/`. For an action from outside, read its source at the pinned version (~19, ~21).
- When a job or Claude gets more or less access, check every sentence about it, also in unchanged files, such as the `description` in `engine/actions/*/action.yml`, and for reviews of forks and other reviews apart (~21).
- `review/instructions.md` is behaviour too. Look for two sentences in it that fit one case and disagree, and for a role that a sentence leaves out (~19).
- The README, `docs/` and the texts in `dashboard/components/` say who can start a review and when. Compare them with `server/is-allowed.ts`, `server/trigger.ts` and `review/start.ts` when one changes, for each kind of PR and author. An approved person with only read access can't start reviews, and a tag by them gets no answer (~7, ~20, ~33).
- An approval belongs to a GitHub account, so its `id` decides and the saved `login` can be old. Try a renamed person, and two accounts saved under one name (~9).
- Without approval, an old session gets a 401 under `/api`, but a 302 to the sign-in from the button (`/again`). Try both with a stranger, a lost approval, a viewer and a request that breaks (~22).
- What the server sends to someone who isn't an admin must not name a repository they can't open, also not in free text, such as a contributor's memory. Below maintain, a person only reads the memory about their own PRs. Compare sentences about it with `server/filter-memories.ts` (~16, ~33).
- Data can look full when nothing is left: a memory whose rules are all hidden still has its headings, and a cleared one has a line break. Try missing and emptied data, as someone who can edit it and someone who can't (~17, ~44).
- The server sets `usage` to `null` for a repository whose cost a person can't see, so a sum can be only a part. Try each total as someone who maintains one repository and writes to another (~31).
- Not every run with a score is a review: a PR that is too big gets a 1 with the mode `rejected`, and a `reply` saves the score again. `outcome` is added up over all runs, so a repeated run can count it twice. Try a rejected, failed, repeated, `reply` and `learn` run, and older runs that miss fields. `engine` is the hash of `engine/` alone: a new prompt, model or Claude action in a workflow keeps it (~31, ~39, ~41).
- `dashboard/components/shell.tsx` is around every page, also Settings and Memory, which `docs/guide.md` promises to everyone let in. Try each as an admin, a viewer and someone without a repository (~17).
- `test/dashboard/` opens the real pages in jsdom. Prove a bug in a page there. For layout or the security policy, build the pages, start `server/node.ts` and open it in `chromium --headless` (~17, ~23, ~42).
- Comments load `pictures` from `app.json`, or with `rings` and no address, from the home repository, which not every reader can open. The dashboard has its own rings. Without `rings`, the policy in `server/server.ts` blocks a redirect to another host. Try both, with and without `rings` and an address, in light and dark (~42, ~51, ~53).
- Old comments keep loading their pictures, and a sync brings none to another home's `pictures`. Try new comments with old pictures, and old comments with new ones. Words drawn in a picture must be in its `alt` too (~52).
- `listAllPulls` in `dashboard/lib/pulls.ts` feeds the PR page, the overview, the PR sheet and the search. Try a change in all four: a wrong order only shows in the search (~23).
- The fakes in `test/fakes/` can answer without looking at what they were asked, which hides a wrong path, query or argument. Break each part of a changed request or `gh` call, and check that a test fails (~28, ~34, ~40).
- `test/server/` runs twice: on Node as `server`, and in Cloudflare's simulator as `cloudflare`. Run both after a change there, the second in a copy in `$TMPDIR`, because the review's sandbox breaks it. Neither covers `server/node.ts` or `cloudflare.ts` (~23, ~32).
- Cloudflare does things that the Node server doesn't, such as `cache-control` on the pages. After a change to pages, headers, start or stop, compare `wrangler dev` with `node engine/src/server/node.ts`, and stop the Node server with an idle, an unused and a busy connection open (~27).
- `test/node/` starts the Node server, setup and sync as their own processes. A review can't build the `Dockerfile`, so follow its steps in a copy of `engine/`. A strict Kubernetes cluster asks for a user by number (~27, ~34, ~43).
- `sync/` must not lose or mix up work in a home repository. Try an edit on the main branch and one in the open PR, with a leftover `update-reviewer` branch, and let each `git` and `gh` step fail and run it again. Try a file `müller.ts` too: without `-z`, git writes such names as codes (~40).
- `docs/set-up.md` has the steps of `pnpm run setup` by hand, so compare permissions, events, addresses and secrets when either changes. Try setup in a copy with a made-up `gh` and `fetch`: let each step fail and run it again, with a wrong `secrets.env` and another app name on GitHub (~27, ~34).
- `settings/paths.ts` has the paths of the data, but the workflows, the text that tells Claude where its memory is, and the import in `cloudflare.ts` spell them out. When a path changes, check all of these, and both servers (~28).
- `GLOSSARY.md` has a "Don't say" column. A new word must be added, also for a type, a function or a file, and an existing word must cover its new use (~16, ~21, ~27, ~29, ~31, ~50).
- `.agents/docs/testing.md` says where each folder of tests runs, and `AGENTS.md` lists the test projects. Compare both with `vitest.config.ts` when it changes (~23, ~32).
- A change to `settings.json` that changes nothing still succeeds. Check that an API route that removes something refuses when it isn't there (~9).
- `{}` is a valid change of settings, and removes all settings of a repository. Hono's `validator("json")` passes `{}` on when a request isn't sent as JSON, so a route that reads a body must use `checkBody` in `server/api.ts`. Try another content type and broken JSON, and check that nothing was saved (~11).
- An object can carry more than its type says, such as the `aud` and `exp` of a session, and `settings.json` keeps it all. After a save, compare the whole file, because the dashboard and `toMatchObject` hide extra fields (~20).
