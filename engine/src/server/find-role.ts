import { type Octokit, RequestError } from "octokit";
import { type HomeFiles, isAdmin, isAllowedIn } from "../settings/people.ts";
import { type Role, toRole } from "../settings/roles.ts";
import type { Person } from "../settings/settings.ts";

type RoleQuestion = HomeFiles & {
  github: Octokit;
  person: Person;
  repository: string;
};

export async function findRole(question: RoleQuestion): Promise<Role | null> {
  const { person, appInfo } = question;

  if (isAdmin(person, appInfo)) {
    return "admin";
  }

  return isAllowedIn(person, question) ? findGitHubRole(question) : null;
}

async function findGitHubRole({ github, person, repository }: RoleQuestion): Promise<Role | null> {
  const [owner = "", repo = ""] = repository.split("/");

  try {
    const { data } = await github.rest.repos.getCollaboratorPermissionLevel({
      owner,
      repo,
      username: person.login,
    });

    const isSameAccount = data.user?.id === person.id;
    return isSameAccount ? toRole(data) : null;
  } catch (error) {
    if (error instanceof RequestError && error.status === 404) {
      return null;
    }

    throw error;
  }
}
