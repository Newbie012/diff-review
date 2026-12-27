# Guide

## Start a review

You need an approval from an admin, and write access to the repository.

- **For all your PRs:** opt in, under Settings in the dashboard. Drafts wait until they're ready.
- **For one PR:** add the app's label, tag the app in a comment, such as `@name have a look`, or press `Review` in the dashboard.

Three things stop a review:

- **The PR is too big.** Over 500 changed lines of code, it's rejected right away. Tests, docs and deleted files don't count. The limit and the kinds of files are [settings](#settings).
- **The PR is from a fork.** A push doesn't start a review. [Ask again](how-it-works.md#prs-from-forks) when you want one.
- **The PR had 10 reviews.** It pauses, and the status stays yellow. Press `Continue` in the main comment for 10 more.

## Scores

| Score | What it found                               | Status on the commit |
| ----- | ------------------------------------------- | -------------------- |
| 5     | Nothing                                     | Green                |
| 4     | Only nitpicks                               | Green                |
| 3     | A moderate finding                          | Red                  |
| 2     | A major finding                             | Red                  |
| 1     | The PR is too big, or its approach is wrong | Red                  |

## Talk to it

- **You disagree:** reply to the finding and say why. It answers you, or takes the finding back.
- **You have a question:** tag it anywhere on the PR. It stays out of other conversations.
- **You want another look:** press `Review again` in the main comment.

👀 on your comment means that it's on it, and 👍 that it has nothing to add.

## Who can do what

An admin lets people in, under Settings in the dashboard. After that, it depends on your access to each repository on GitHub:

| Your access       | What you can do                                                                                    |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| None              | The repository isn't there                                                                         |
| Read or triage    | See its reviews, findings and open PRs                                                             |
| Write             | Also start and continue reviews, and talk to the reviewer                                          |
| Maintain or admin | Also see costs, and see and change its settings and memory. The reviewer learns from your comments |

Everyone sees the default settings, and what the reviewer remembers about their own PRs. The `admins` in [app.json](../../app.json) see and change everything.

## Settings

Change them in the dashboard, for all repositories or for one. The next review uses them. They are saved in [settings.json](../../settings.json).

| Setting           | What it does                                                                           |
| ----------------- | -------------------------------------------------------------------------------------- |
| `reviewEveryPull` | Reviews every PR that isn't a draft or from a fork, also when its author didn't opt in |
| `maxCodeLines`    | A PR that changes more code than this is rejected                                      |
| `maxTestLines`    | A PR that changes more lines of tests than this is rejected. `null` for no limit       |
| `testFiles`       | Which files are tests, and don't count as code                                         |
| `uncountedFiles`  | Which files never count, such as generated files and docs                              |
| `maxReviews`      | How many reviews one PR gets before it pauses                                          |
| `tone`            | How it sounds, in your own words, such as "Plain and neutral."                         |

A setting that isn't in the file has [its first value](../src/settings/settings.ts). Lists of files work like in `.gitignore`: `test/` is every folder with that name, `*.spec.*` is a file name, and `src/api` starts at the top. Only `!` doesn't work. Deleted files never count, and neither do files that `.gitattributes` marks as `linguist-generated`.

## Memory

After a merge, it saves what it missed and what you declined, so that the next review is better. It's in `memory/`, and the people in the last column can read and edit their part in the dashboard. Everyone can read what it remembers about their own PRs. An organization can [turn that last part off](set-up.md#appjson).

| File                      | What it's for         | Who it learns from, and who can edit it       |
| ------------------------- | --------------------- | --------------------------------------------- |
| `organization.md`         | Every repository      | Admins                                        |
| `<owner>/<repository>.md` | One repository        | Admins, and people with maintain access to it |
| `contributors/<login>.md` | The PRs of one person | Admins                                        |

## Numbers

The dashboard shows open PRs, findings with their proof, and runs. With maintain access, you also see what they cost. Admins also see who uses it. `METRICS.md` has the numbers by month and by repository, and is updated once a day.
