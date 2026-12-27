# Agent guidelines

The reviewer itself is in `engine/`. Read [engine/AGENTS.md](engine/AGENTS.md) first: it has the commands, where things are, what breaks easily, and the rules for code and PRs.

`engine/` and the workflows are the same for every organization, and an update replaces them. The rest belongs to this one: `app.json`, `settings.json`, `memory/`, `metrics/`, `prepare/`, the app's picture in `avatar/`, and `cloudflare.ts` with `wrangler.jsonc`. The live app runs on Cloudflare.

- Ask before you run `pnpm run deploy` or `pnpm run setup`.
- A change to a workflow or to `engine/src/review/` works from the merge on, without a deploy.
- Keep the README short, for busy readers. Details go in `engine/docs/`.
