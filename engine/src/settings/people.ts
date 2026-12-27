import type { AppInfo } from "./app-info.ts";
import type { Person, SettingsFile } from "./settings.ts";

export type HomeFiles = { appInfo: AppInfo; settings: SettingsFile };

export function isAllowedIn(person: Person, { appInfo, settings }: HomeFiles): boolean {
  const { approved = [] } = settings;
  return isAdmin(person, appInfo) || approved.some(({ id }) => id === person.id);
}

export function isOptedIn(person: Person, { optedIn = [] }: SettingsFile): boolean {
  return optedIn.some(({ id }) => id === person.id);
}

export function isAdmin({ login }: Person, { admins }: AppInfo): boolean {
  return admins.includes(login);
}
