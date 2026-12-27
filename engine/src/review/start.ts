import { readFileSync } from "node:fs";
import { type Action, can, type Role } from "../settings/roles.ts";
import { readRequiredEnv, writeOutput } from "./actions.ts";
import { appInfo } from "./app-info.ts";
import { GitHubRepository } from "./github.ts";
import { MainComment } from "./main-comment.ts";
import { toStatus } from "./progress.ts";
import { PullRequest } from "./pull-request.ts";
import { findRole } from "./find-role.ts";
import { settings } from "./settings.ts";

type Participant = { login: string; role: Role | null };

const MEMORY_ACTIONS: Record<string, Action> = {
  organization: "change the shared memory",
  repository: "teach the repository's rules",
  contributor: "change the shared memory",
};

const NOT_CODE =
  /(^|\/)(tests?|__tests__|__snapshots__|fixtures|docs|generated|vendor|\.changeset|\.agents)\/|\.(md|mdx|sql|json|snap|lock|sum)$|[._](spec|test)\.\w+$|-lock\.\w+$/;

const repository = new GitHubRepository(readRequiredEnv("REPOSITORY"));
const pull = new PullRequest(repository, readRequiredEnv("PR_NUMBER"));

const bot = `${readRequiredEnv("APP_SLUG")}[bot]`;
const { title, author, openedAt, sha, isFork, isLabeled } = pull.readInfo();
const mode = findMode();

if (mode === "review" || mode === "reply") {
  pull.setStatus(sha, { state: "pending", description: "Reviewing" });
}

writeOutput("mode", mode);
writeOutput("head-sha", sha);
writeOutput("title", title);
writeOutput("author", author);
writeOutput("opened-at", openedAt);
writeOutput("is-fork", String(isFork));
writeOutput("tone", settings.tone);
writeOutput("read-at", new Date().toISOString().replace(/\.\d+/, ""));

const participants = ["review", "reply", "learn"].includes(mode) ? findParticipants() : [];
writeOutput("people", describePeople(participants));
writeOutput("memory-parts", mode === "learn" ? listMemoryParts(participants) : "none");

writeOutput(
  "schema",
  JSON.stringify(JSON.parse(readFileSync(new URL("schema.json", import.meta.url), "utf8"))),
);

function findMode(): string {
  const trigger = readRequiredEnv("TRIGGER");

  if (isFork && trigger === "learn") {
    console.log("Skipping: there is nothing to learn from the single reviews of a fork.");
    return "skip";
  }

  const comment = new MainComment(pull, bot);
  const { progress } = comment;
  const isCheckedByServer = trigger === "again" || trigger === "reply";
  const isAfterReview = trigger === "learn" && progress.reviews > 0;

  if (!isCheckedByServer && !isAfterReview && !isLabeledByDeveloper()) {
    console.log("Skipping: whoever added the label can't start reviews.");
    return "skip";
  }

  if (isFork && isLabeled) {
    pull.removeLabel(appInfo.name);
  }

  if (trigger === "learn") {
    return "learn";
  }

  if (trigger === "reply" && progress.reviews > 0 && !isFork) {
    return "reply";
  }

  const lines = countCodeLines();

  if (lines > settings.maxCodeLines) {
    const rejected = {
      ...progress,
      isRejected: true,
      unreviewedPushes: 0,
      note: `This PR is too big to review. It changes ${lines} lines of code, not counting tests, docs and deleted files, and the limit is ${settings.maxCodeLines}. Split it into PRs that each work on their own.`,
    };

    comment.save(rejected);
    pull.setStatus(sha, { state: "failure", description: `1/5: too big (${lines} lines)` });
    return "rejected";
  }

  if (trigger === "again" || isFork) {
    const reviewLimit = progress.reviews + settings.maxReviews;
    comment.showRunning({ ...progress, reviewLimit, unreviewedPushes: 0 });
    return "review";
  }

  if (progress.reviews >= progress.reviewLimit) {
    const paused = { ...progress, unreviewedPushes: progress.unreviewedPushes + 1 };
    comment.save(paused);
    pull.setStatus(sha, toStatus(paused));
    return "paused";
  }

  comment.showRunning(progress);
  return "review";
}

function isLabeledByDeveloper(): boolean {
  const labeler = pull.findLabeler(appInfo.name);

  return (
    labeler !== null &&
    (labeler.login === bot || can(findRole(repository, labeler), "start reviews"))
  );
}

function findParticipants(): Participant[] {
  return pull
    .readParticipants()
    .map((person) => ({ login: person.login, role: findRole(repository, person) }));
}

function describePeople(participants: Participant[]): string {
  const people = participants
    .filter(({ role }) => can(role, "talk to the reviewer"))
    .map(({ login, role }) => `${login} (${role})`)
    .join(", ");

  return people === "" ? "nobody yet" : people;
}

function listMemoryParts(participants: Participant[]): string {
  const parts = Object.entries(MEMORY_ACTIONS)
    .filter(([, action]) => participants.some(({ role }) => can(role, action)))
    .map(([part]) => part)
    .filter((part) => part !== "contributor" || appInfo.remembersPeople !== false)
    .join(", ");

  return parts === "" ? "none" : parts;
}

function countCodeLines(): number {
  return pull
    .readFiles()
    .filter(({ filename, status }) => status !== "removed" && !NOT_CODE.test(filename))
    .reduce((total, { additions, deletions }) => total + additions + deletions, 0);
}
