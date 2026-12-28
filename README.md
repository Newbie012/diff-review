# PR reviewer

Claude reviews your PRs. It looks for real bugs, tries to prove each one, and gives the PR a score.

## Get a review

You need a yes from an admin, and write access to the repository. An admin can also choose [your role](https://github.com/Newbie012/review-engine/blob/main/engine/docs/guide.md#who-can-do-what). Then:

- **For all your PRs:** opt in, under Settings in the dashboard.
- **For one PR:** tag the app in a comment.

After that, it reviews every push, with [a few exceptions](https://github.com/Newbie012/review-engine/blob/main/engine/docs/guide.md#start-a-review). The app's name and the dashboard's address are in [app.json](app.json).

## Read the score

|                                                                                                                                                                                                                                                                                                                                         | Score  | What it means                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Newbie012/review-engine/main/engine/src/dashboard/public/rings/5-dark.svg"><img src="https://raw.githubusercontent.com/Newbie012/review-engine/main/engine/src/dashboard/public/rings/5-light.svg" width="200" alt="Score 5"></picture> | 5 or 4 | Good to go, with nitpicks at most           |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Newbie012/review-engine/main/engine/src/dashboard/public/rings/3-dark.svg"><img src="https://raw.githubusercontent.com/Newbie012/review-engine/main/engine/src/dashboard/public/rings/3-light.svg" width="200" alt="Score 3"></picture> | 3 or 2 | It found something to fix first             |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Newbie012/review-engine/main/engine/src/dashboard/public/rings/1-dark.svg"><img src="https://raw.githubusercontent.com/Newbie012/review-engine/main/engine/src/dashboard/public/rings/1-light.svg" width="200" alt="Score 1"></picture> | 1      | The PR is too big, or its approach is wrong |

Do you disagree, or have a question? Reply to the finding, or tag the app.

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Newbie012/review-engine/main/engine/docs/pictures/architecture-dark.svg">
  <img src="https://raw.githubusercontent.com/Newbie012/review-engine/main/engine/docs/pictures/architecture-light.svg" alt="The architecture. A PR on GitHub sends a webhook to the server in server/, which also answers the dashboard and commits what people save. The server checks the signature and who asked, and starts review.yml in the home repository with workflow_dispatch. The job start picks what to do. Then either review runs, where Claude reads the code and runs tests, or fork, where the tests run without secrets. The job send puts the main comment, the findings and the status on the PR, and saves metrics/ and, after a merge, memory/.">
</picture>

## More

- [Guide](https://github.com/Newbie012/review-engine/blob/main/engine/docs/guide.md): settings, memory, and who can do what
- [How it works](https://github.com/Newbie012/review-engine/blob/main/engine/docs/how-it-works.md): forks, access, and what it saves
- [Get a repository ready for tests](https://github.com/Newbie012/review-engine/blob/main/engine/docs/prepare.md)
- [Set it up](https://github.com/Newbie012/review-engine/blob/main/engine/docs/set-up.md) for another organization
- [Work on the code](https://github.com/Newbie012/review-engine/blob/main/engine/AGENTS.md), and [the words we use](https://github.com/Newbie012/review-engine/blob/main/engine/GLOSSARY.md)
