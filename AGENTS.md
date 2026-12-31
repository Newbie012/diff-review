# Agent guidelines

This repository runs the reviewer for the repositories of `ts-safeql` and `Newbie012`. The code is in [review-engine](https://github.com/Newbie012/review-engine): change it there, and read its [AGENTS.md](https://github.com/Newbie012/review-engine/blob/main/engine/AGENTS.md) first.

Here is only what belongs to this home: `app.json`, `settings.json`, `memory/`, `metrics/`, `guest-reviews.json` (when guests got reviews, once there are some), the app's picture in `avatar/`, and `wrangler.jsonc` with its address. The live app runs on Cloudflare.

## Update the reviewer

1. Read what changed in `review-engine`. Its code gets the secrets of this repository.
2. Put the new commit in both `review.yml` and `metrics.yml`, in `.github/workflows/`.
3. Run `pnpm run engine`, which gets that version, and `pnpm check`.
4. After the merge, reviews use it at once. The server and the dashboard change with `pnpm run deploy`.

## Rules

- Ask before you run `pnpm run deploy` or `pnpm run setup`.
- This repository is public, and so are its logs.
- Keep the README short, for busy readers. What the reviewer does and how it works goes in `review-engine`.
- Lessons about the code of `review-engine` that stay true go in its [Easy to get wrong](https://github.com/Newbie012/review-engine/blob/main/engine/.agents/docs/easy-to-get-wrong.md). Move them there from `memory/Newbie012/review-engine.md` now and then.
