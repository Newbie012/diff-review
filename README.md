# diff-review

A GitHub App that reviews the PRs of [SafeQL](https://github.com/ts-safeql/safeql), and those of its own code. It looks for real bugs, tries to prove each one, and gives the PR a score.

The code is in [review-engine](https://github.com/Newbie012/review-engine), which also says [what the scores mean](https://github.com/Newbie012/review-engine#read-the-score) and [how it works](https://github.com/Newbie012/review-engine#how-it-works). Here are the settings, the memory and the metrics, and the workflow that runs the reviews.

## Get a review

You need a yes from an admin, and write access to the repository. An admin can also choose [your role](https://github.com/Newbie012/review-engine/blob/main/engine/docs/guide.md#who-can-do-what). Then:

- **For all your PRs:** turn on automatic reviews, under Settings in [the dashboard](https://diff-review.eliya.app), if an admin hasn't done it yet.
- **For one PR:** write `@diff-review` in a comment.

After that, it reviews every push, with [a few exceptions](https://github.com/Newbie012/review-engine/blob/main/engine/docs/guide.md#start-a-review).

Do you disagree, or have a question? Reply to the finding, or write `@diff-review` in a comment.

Are you from outside? An admin can add you as [a guest](https://github.com/Newbie012/review-engine/blob/main/engine/docs/features.md#guests). Then your PRs from forks get reviews by themselves, without any of this. It doesn't answer guests, so ask a maintainer when you disagree with it.

## What's here

- [settings.json](settings.json): what the dashboard saves
- [memory/](memory): what it learned from earlier PRs
- [METRICS.md](METRICS.md): how good the reviews are, and what they cost
- [AGENTS.md](AGENTS.md): how to update the reviewer
