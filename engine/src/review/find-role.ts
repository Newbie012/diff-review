import { isAdmin, isAllowedIn } from "../settings/people.ts";
import { type GitHubAccess, type Role, toRole } from "../settings/roles.ts";
import type { Person } from "../settings/settings.ts";
import { appInfo } from "./app-info.ts";
import type { GitHubRepository } from "./github.ts";
import { settingsFile } from "./settings.ts";

type Permission = GitHubAccess & { user: Person | null };

export function findRole(repository: GitHubRepository, person: Person): Role | null {
  if (isAdmin(person, appInfo)) {
    return "admin";
  }

  if (!isAllowedIn(person, { appInfo, settings: settingsFile })) {
    return null;
  }

  const permission = repository.find<Permission>(`collaborators/${person.login}/permission`);
  return permission?.user?.id === person.id ? toRole(permission) : null;
}
