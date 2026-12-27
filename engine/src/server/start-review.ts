import type { Octokit } from "octokit";
import type { AppInfo } from "../settings/app-info.ts";

type Reviewer = { github: Octokit; appInfo: AppInfo };

type Pull = { owner: string; repository: string; number: string };

type Review = Pull & { trigger: string; "commented-at": string; "started-by": string };

export async function startReview({ github, appInfo }: Reviewer, inputs: Review) {
  const [owner = "", repo = ""] = appInfo.home.split("/");

  await github.rest.actions.createWorkflowDispatch({
    owner,
    repo,
    workflow_id: "review.yml",
    ref: "main",
    inputs,
  });
}

export async function addReviewLabel({ github, appInfo }: Reviewer, pull: Pull) {
  const { owner, repository, number } = pull;

  await github.rest.issues.addLabels({
    owner,
    repo: repository,
    issue_number: Number(number),
    labels: [appInfo.name],
  });
}
