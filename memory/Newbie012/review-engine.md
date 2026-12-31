# What the reviewer learned

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it. `~7` is PR 7 of the private repository where the code was first.

## Read first

- What is easy to get wrong in this code, and what was decided about it, is in `base/engine/.agents/docs/easy-to-get-wrong.md`. Read "Decided" and the parts about the change in every review, and don't report what "Decided" allows (#5).
- Don't repeat a rule of that page here: this file wins, so an old copy would hide a newer text (#5).

## Decided, so don't report

- After a rename of the app, its old name should be gone everywhere, also in `metrics/`. For open PRs, steps in the description are enough, without code for the old name (~48).
- A wrong number of tests in the description is a line in `checked`, not a finding (~23).

## Worth checking

- When a PR changes behaviour that `easy-to-get-wrong.md` describes, check that its sentences are still true. When a PR adds or changes a rule there, compare it with "Decided", with the other parts and with the code it names: a "must not" or "never" can miss an exception said elsewhere (#5).
- Read "this repository" and "the copy" in the docs with both kinds of home in mind: one with a copy of the engine, and one that calls the workflows of another repository (#2, #28).
- A home without a copy can have no `package.json`, so `pnpm run …` fails there. When a PR changes which files a home needs, or a command in the docs, run each in a folder with only `app.json`, `engine/` and the files that the docs tell the reader to copy (#3).
- `readDashboard` runs for every page and again every minute or less, and asks GitHub at least once for each repository. When a PR adds data to it, count the requests with 25 repositories, also on `base/`. What only one page shows belongs in a route of its own (#8).
- The dashboard's data grows with every run. `localStorage` holds about 5 million characters, which some 2,000 runs with findings fill. When a PR saves or copies that data, try 2,500 runs. The fake `caches` has no limit, so try that in Chromium (#32).
- In the dashboard's data, `repositories` has only the active ones, and `roles` also the archived ones, whose old reviews, costs and rules stay visible. Code that asks what someone may see must use `roles`, not an empty or missing name in `repositories`. When a PR leaves something out of either, search every use of both in `server/` and `dashboard/`, and try someone who isn't an admin and has only what is left out (#19).
- A route that checks `settings.json` and then saves reads it twice, so the check must also be inside `change`. Send the same request 20 times, each 1 ms later: all at once can hide it (#35).
- When code takes one error of GitHub for an answer, such as a 404 for "not there", let the fake give another one, such as a 403, and check that a test fails when both count the same (#8).
- A fake answer can lack what GitHub's has, such as the folders in an archive. Compare both (#31).
- The server can start to read before it knows if someone may come in. After a change to that order, let each request fail in turn for someone who lost the approval, and compare with `base/`: only a 401 makes the browser delete the dashboard it saved (#33).
- With polling, each comment needs its own 👀 and run, and only pushes found together may share one. After a change to how the server finds what already started, try two comments on one PR in one poll, a restart, and a start that failed (#9). `hasRun` finds a run by its title: when something new starts one with the same title, put both events in one poll, and follow the run to its end (#34).
- The server opens its apps in two places: `server.ts` for each request, and `node.ts` for polling. When it gets a new secret, app or setting, break each place in turn, and see that a test fails (#22).
- When a setting in `app.json` can have a wrong value, try one in `node.ts`, in `createServer` (Cloudflare) and in `review/start.ts`. Each must stop at the start, not at a request or after the PR says "Reviewing" (#28). In `settings.json`, try a word, an object, 0 and a very high number for each limit: a comparison with a word is false, so the limit vanishes (#34). Then read what the dashboard shows for a wrong value, such as the date `2027-02-30` (#36).
- The `.pem` that GitHub gives for an app works on Node, but Cloudflare needs PKCS#8, and `secrets.env` needs any key on one line. Follow new steps about a key with one from `openssl genrsa -traditional`, for both (#22).
- With `"apps": "split"`, the reviewer's app only reads code and has no access to actions. Check each new call to GitHub with that access: it can hide a comment, but not resolve a conversation (#23).
- No test runs `review.yml`, so swap each value that `review/start.ts` writes for it, such as an access level. A test can read them from `outputs` of `driver.startRun` (#23).
- A picture that a home chooses can have any shape, and the dashboard shows it in a square. Try a wide and a tall PNG in a real browser: an SVG with a `viewBox` hides the bug (#10).
- The root font of the dashboard grows with the window above 1440px, so sizes in `rem` grow and those in `px` don't. Measure parts that must fit together at 1280, 1920 and 2560px, and a row with a text field also at 375px (#21, #36).
- A PR with one commit can be squashed under the title of that commit. When you report a title, say that the commit needs the new one too (#11).
- The job in `review-fork.yml` that tries a fork's tests gets the PR's code in its own way, not with `read-pull`. When either changes how it gets code, give both the same repository. When that job gets another file, check its list in `AGENTS.md` (#12).
- In a list with suggestions, `items` of Base UI's `Autocomplete` must have every row that is drawn, also an extra one such as "Add … from GitHub", or the arrow keys skip it. Its highlight can outlive a change of `autoHighlight` by one key, so Enter can choose another row than the text says (#13).
- Lists of suggestions share `searchCandidates`, which ranks people and shows 50. After a change to one, try names whose expected order isn't alphabetical, and more than 50, in each list (#39).
- In the dashboard, what shows while something is saved finds its row by what the change says. Try two actions on the same person that could look the same, such as adding someone already listed and removing them (#18). Adding them again must keep what was chosen for them, such as a last day (#36).
- Compare every new name with the "Don't say" column of `GLOSSARY.md`, also of steps, jobs and actions in workflows and examples, and with its first column: a word that already means something else, such as "label" for a picture or `lastDay` for the last 24 hours, needs another word. When a PR adds a word there, search its own code for it. Steps in `.github/prepare-review/` say "prepare", but one that only installs a tool may say "Set up Go" (#13, #17, #20, #23, #34, #36).
- The name of a workflow step can be the only place with its reason. When a PR shortens it, report a reason that the docs don't have either (#17).
- A step that runs out of time fails, but a job that does is `cancelled`, and `send` in `review.yml` skips after a cancelled job: the PR stays on "Reviewing" and no metrics are saved. When a step is slow or tries again, compare the sum of the steps' `timeout-minutes` with the job's (#14).
- "Re-run failed jobs" keeps the outputs of the jobs that passed. When a job gets something that expires from an earlier job, such as a token, follow a second try of only the later job, hours later (#24).

## How to try things in a review

- `test/` below is in `engine/`, and `server/` in `engine/src/`.
- `test/server/` runs twice: on Node as `server`, and in Cloudflare's simulator as `cloudflare`. Run both after a change there, the second in a copy in `$TMPDIR`, because the review's sandbox breaks it (~23, ~32). Run `test/dashboard/` too: its pages use the same server, but in jsdom (#31).
- To count requests to GitHub, wrap `globalThis.fetch` in the test (#8, #33). To let one fail, use `driver.forbidOnGitHub` with the end of its path (#33).
- To find what a change hides in the dashboard, open every page twice, with and without the new condition, and compare `readPage()` of each (#19).
- In a test of polling, use `usePolling({ minutesAgo: 1 })` or more. 0 hides a bug, because the event and its run fall in the same second (#9).
- `writeOnPage` pastes the whole text at once, which hides bugs between two letters. Try `typeOnPage` too: a letter more or less after a full match, cleared, and the arrow keys before and after typing (#13).
- To see what a page shows while it saves or loads, call `blockServer()` after `openPage`, or another `block…()` before it, and read `listPageStatuses`. Then take out each spinner and each value that shows at once, and see that a test fails (#18, #32).
- The fake GitHub finds a person only with the same capitals, and the real one with any. A 404 for `@Xavier` in a test is no bug (#13).
- For `wrangler dev`, use a copy with a real copy of `node_modules` (a link fails), and without `build` in `wrangler.jsonc` (#9).
- To measure one component, put its classes and the built CSS in a small HTML page, and read `getBoundingClientRect` with `chromium --headless --window-size=… --dump-dom` (#21).
- A review can't build the `Dockerfile`, so follow its steps in a copy of `engine/` (~27, ~34, ~43).
- The submodule scripts in `actions/read-pull/` and `actions/create-token/` run without a real token: in `$TMPDIR`, make a repository with `octocat/Hello-World` as a submodule, by HTTPS and by SSH, next to one that doesn't exist, with a made-up `gh` first in `PATH` and a new clone for each try (#12, #24).
- A review can't run a workflow. To see when a step fails and which outputs it leaves, read the action at its pinned commit and `StepsRunner.cs` of `actions/runner` (#14).
