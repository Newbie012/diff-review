# What the reviewer learned about this repository

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it.

## Easy to get wrong

- There are two kinds of home: one with a copy of the engine, and one that calls the workflows of another repository. Check each change to a workflow, a script or a doc for both, and read "this repository" and "the copy" in the docs with both in mind (#2).
- `metrics.yml` commits and pulls in the home's own checkout, so a step that changes or replaces tracked files can stop the push. After a change to its steps, run them in a throwaway git repository with the same engine copy, an older one and none, and once with a new commit on the remote (#2).
- A `schedule` in a called workflow starts nothing in the home. When a workflow gets a new trigger, input or secret, compare it with the example and the text in `engine/docs/set-up.md` for a home without the code (#2).
