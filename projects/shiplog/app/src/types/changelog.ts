export type EntryCategory =
  | "feature"
  | "fix"
  | "improvement"
  | "breaking"
  | "removed"
  | "security";

export interface ChangelogEntry {
  id: string;
  releaseId: string;
  category: EntryCategory;
  title: string;
  description: string;
  sortOrder: number;
  sourceType: "commit" | "pr" | "manual";
  sourceRef: string | null;
  createdAt: string;
}

export interface Release {
  id: string;
  projectId: string;
  version: string;
  title: string;
  publishedAt: string | null;
  isDraft: boolean;
  commitRangeStart: string | null;
  commitRangeEnd: string | null;
  viewCount: number;
  entries: ChangelogEntry[];
  createdAt: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  slug: string;
  githubRepoFullName: string;
  githubRepoId: number;
  defaultBranch: string;
  isPublic: boolean;
  customDomain: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  githubUsername: string;
  displayName: string;
  avatarUrl: string;
  plan: "free" | "pro" | "team";
  stripeCustomerId: string | null;
  createdAt: string;
}

export const CATEGORY_LABELS: Record<EntryCategory, string> = {
  feature: "Feature",
  fix: "Fix",
  improvement: "Improvement",
  breaking: "Breaking Change",
  removed: "Removed",
  security: "Security",
};

export const PLAN_LIMITS = {
  free: { maxProjects: 1, maxGenerationsPerMonth: 5 },
  pro: { maxProjects: Infinity, maxGenerationsPerMonth: Infinity },
  team: { maxProjects: Infinity, maxGenerationsPerMonth: Infinity },
} as const;
