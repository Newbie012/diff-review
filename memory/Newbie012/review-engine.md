# What the reviewer learned

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it. `~7` is PR 7 of the private repository where the code was first, and `diff-review#1` one of `Newbie012/diff-review`, where it was after that.

## Read first

- What is easy to get wrong in this code, and what was decided about it, is in `base/engine/.agents/docs/easy-to-get-wrong.md`. Read "Decided" and the parts about the change in every review, and don't report what "Decided" allows. Here is only what that page leaves out (#5).
- Don't repeat a rule of that page here, because this file wins over it and an old copy would hide a newer text (#5).

## Decided, so don't report

- After a rename of the app, its old name should be gone everywhere, also in `metrics/`. For open PRs, steps in the description are enough, without code for the old name (~48).
- A wrong number of tests in the description is a line in `checked`, not a finding (~23).

## Worth checking

- When a PR changes behaviour that `easy-to-get-wrong.md` describes, check that its sentences are still true. When a PR adds or changes a rule there, compare it with "Decided", with the other parts and with the code it names: a "must not" or "never" can miss an exception said elsewhere (#5).
- Read "this repository" and "the copy" in the docs with both kinds of home in mind: one with a copy of the engine, and one that calls the workflows of another repository (#2, #28).
- A home that calls the workflows of another repository can have no `package.json`, so `pnpm run …` fails there. When a PR changes which files a home needs, or a command in the docs, run each documented command in a folder with only `app.json`, `engine/` and the files that the docs tell the reader to copy (#3).
- `readDashboard` runs for every page and again every minute or less, and already asks GitHub once or more for each repository. When a PR adds data to it, count the requests with 25 repositories on `base/` and on the PR. What only one page shows belongs in a route of its own, like `preparation` (#8).
- The dashboard's data grows with every run. `localStorage` holds about 5 million characters, which some 2,000 runs with findings fill. When a PR saves or copies that data, try 2,500 runs. The fake `caches` has no limit, so try that in Chromium (#32).
- In the dashboard's data, `repositories` has only the active ones, and `roles` also the archived ones, whose old reviews, costs and rules stay visible. Code that asks what someone may see must use `roles`, not an empty or missing name in `repositories`. When a PR leaves something out of either, search every use of both in `server/` and `dashboard/`, and try someone who isn't an admin and has only what is left out (#19).
- When code takes one error of GitHub for an answer, such as a 404 for "not there", let the fake give another one, such as a 403, and check that a test fails when both count the same (#8).
- A fake answer can lack what GitHub's has, such as the folders in an archive. Compare it with a real one (#31).
- With polling, each comment needs its own 👀 and run, and only pushes found together may share one. After a change to how the server finds what already started, try two comments on one PR in one poll, a restart, and a start that failed (#9).
- The server opens its apps in two places: `server.ts` for each request, and `node.ts` for polling. When it gets a new secret, app or setting, break each place in turn, and see that a test fails (#22).
- When a setting in `app.json` can have a wrong value, try one in `node.ts`, in `createServer` (Cloudflare) and in `review/start.ts`. Each must stop at the start, not at a request or after the PR says "Reviewing" (#28).
- The `.pem` that GitHub gives for an app works on Node, but Cloudflare needs PKCS#8, and `secrets.env` needs any key on one line. Follow new steps about a key with one from `openssl genrsa -traditional`, for both (#22).
- With `"apps": "split"`, the reviewer's app only reads code and has no access to actions. Check each new call to GitHub with that access: it can hide a comment, but not resolve a conversation (#23).
- No test runs `review.yml`, so swap each value that `review/start.ts` writes for it, such as an access level. A test can read them from `outputs` of `driver.startRun` (#23).
- A picture that a home chooses can have any shape, and the dashboard shows it in a square. Try a wide and a tall PNG in a real browser: an SVG with a `viewBox` keeps its shape and hides the bug (#10).
- The root font of the dashboard grows with the window above 1440px, up to 116%, so sizes in `rem` grow (also Tailwind's `size-4` or `w-8`) and those in `px` don't. When a PR changes sizes or positions of parts that must fit together, measure them at 1280, 1920 and 2560px (#21).
- A PR with one commit can be squashed under the title of that commit. When you report a title, say that the commit needs the new one too (#11).
- The job in `review-fork.yml` that tries a fork's tests gets the PR's code in its own way, not with `read-pull`. When either changes how it gets code, give both the same repository. When that job gets another file, check the sentence in `AGENTS.md` that lists its files (#12).
- In a list with suggestions, `items` of Base UI's `Autocomplete` must have every row that is drawn, also an extra one such as "Add … from GitHub", or the arrow keys skip it. Its highlight can outlive a change of `autoHighlight` by one key, so Enter can choose another row than the text says (#13).
- In the dashboard, what shows while something is saved finds its row by what the change says. Try two actions on the same person that could look the same, such as adding someone who is already listed next to removing them (#18).
- Compare every new name with the "Don't say" column of `GLOSSARY.md`, also of steps, jobs and actions in workflows and in examples. When a PR adds a word there, search its own code for it. Names of GitHub's own fields may stay. The steps in `.github/prepare-review/` are "prepare", not "setup", but a step that only installs a tool may be "Set up Go" (#13, #17).
- Compare new words with the first column of `GLOSSARY.md` too: one that already means something else, such as "label" for a picture, needs another word and its own row. Check that the rows next to it still fit (#20, #23).
- The code has no comments, so the name of a workflow step can be the only place with its reason. When a PR shortens it, search the docs for the reason, and report it when it's gone (#17).
- A step that runs out of time fails, but a job that does is `cancelled`, and `send` in `review.yml` skips after a cancelled job: the PR stays on "Reviewing" and no metrics are saved. When a workflow gets a step that is slow or tries again, add up the `timeout-minutes` of the steps that can run after each other and compare that with the job's (#14).
- "Re-run failed jobs" keeps the outputs of the jobs that passed. When a job gets something that expires from an earlier job, such as a token, follow a second try of only the later job, hours later, and check that the docs say what to do (#24).

## How to try things in a review

- `test/` below is in `engine/`, and `server/` in `engine/src/`.
- `test/server/` runs twice: on Node as `server`, and in Cloudflare's simulator as `cloudflare`. Run both after a change there, the second in a copy in `$TMPDIR`, because the review's sandbox breaks it (~23, ~32). Run `test/dashboard/` too: its pages use the same server, but in jsdom (#31).
- To count requests to GitHub, add a counter to `createGitHubFetch` in a copy of `test/test-driver.ts` (#8).
- To find what a change hides in the dashboard, open every page twice in one small test, with and without the new condition, and compare `readPage()` of each (#19).
- In a test of polling, use `usePolling({ minutesAgo: 1 })` or more. With 0, the event and its run fall in the same second, which hides a bug (#9).
- `writeOnPage` pastes the whole text at once, which hides bugs between two letters. Try a field with `typeOnPage` too: letter by letter, with a letter more or less after a full match, cleared, and with the arrow keys before and after typing (#13).
- To see what a page shows while it saves or loads, call `blockServer()` after `openPage`, or `blockCandidates()` or `blockDashboard()` before it, and read `listPageStatuses`. Then take out each spinner and each value that shows at once, one at a time, and see that a test fails (#18, #32).
- The fake GitHub finds a person only with the same capitals, and the real one with any. A 404 for `@Xavier` in a test is no bug (#13).
- For `wrangler dev`, use a copy with a real copy of `node_modules`, because a link to it fails in the sandbox, and without `build` in `wrangler.jsonc` (#9).
- Prove a bug in the dashboard in `test/dashboard/`. For layout or the security policy, build the pages, start `server/node.ts` and open it in `chromium --headless` (~17, ~23, ~42).
- To measure one component without the server, put its classes and the built CSS in a small HTML page, and read `getBoundingClientRect` with `chromium --headless --window-size=… --dump-dom`. Set the state and the font size before the page loads, or it is measured mid-transition (#21).
- A review can't build the `Dockerfile`, so follow its steps in a copy of `engine/` (~27, ~34, ~43).
- The submodule scripts in `actions/read-pull/` and `actions/create-token/` run in a review without a real token: make a small repository in `$TMPDIR` with the public `octocat/Hello-World` as a submodule, by HTTPS and by SSH, next to one that doesn't exist, and put a made-up `gh` first in `PATH`. Use a new clone for each try (#12, #24).
- A review can't run a workflow. To see when a step counts as failed and which outputs it leaves, read the action at its pinned commit and `StepsRunner.cs` of `actions/runner` (#14).
- To check that a PR changes only names in workflows, load both versions with Python's `yaml`, drop every `name`, and compare. Then search the code and docs for each old name (#17).
