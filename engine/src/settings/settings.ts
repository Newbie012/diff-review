import type { RepositoryRole, Role } from "./roles.ts";

export type Settings = {
  reviewEveryPull: boolean;
  maxCodeLines: number;
  maxReviews: number;
  tone: string;
};

export type Person = { login: string; id: number };

export type Approval = Person & {
  role?: Role;
  repositoryRoles?: Record<string, RepositoryRole>;
};

export type SettingsFile = {
  defaults: Settings;
  repositories: Record<string, Partial<Settings>>;
  approved?: Approval[] | undefined;
  optedIn?: Person[] | undefined;
};

export const LIMITS = { maxCodeLines: 10_000, maxReviews: 100, toneLength: 300 };

export function findSettings({ defaults, repositories }: SettingsFile, repository: string) {
  return { ...defaults, ...repositories[repository] };
}

export function readChanges(value: unknown): Partial<Settings> | null {
  const { reviewEveryPull, maxCodeLines, maxReviews, tone } = Object(value);

  const isValid =
    (reviewEveryPull === undefined || typeof reviewEveryPull === "boolean") &&
    isCount(maxCodeLines, LIMITS.maxCodeLines) &&
    isCount(maxReviews, LIMITS.maxReviews) &&
    isText(tone, LIMITS.toneLength);

  if (!isValid) {
    return null;
  }

  return {
    ...(reviewEveryPull !== undefined && { reviewEveryPull }),
    ...(maxCodeLines !== undefined && { maxCodeLines }),
    ...(maxReviews !== undefined && { maxReviews }),
    ...(tone !== undefined && { tone: tone.replace(/\s+/g, " ").trim() }),
  };
}

function isCount(value: unknown, limit: number): boolean {
  const isPossible = Number.isInteger(value) && Number(value) >= 1 && Number(value) <= limit;
  return value === undefined || isPossible;
}

function isText(value: unknown, limit: number): boolean {
  const isPossible = typeof value === "string" && value.trim() !== "" && value.length <= limit;
  return value === undefined || isPossible;
}
