/** Supabase database types for ShipLog */

export type Plan = "free" | "pro" | "team";
export type EntryCategory = "feature" | "fix" | "improvement" | "breaking" | "removed" | "security";
export type SourceType = "commit" | "pr" | "manual";

export interface Profile {
  id: string;
  github_username: string;
  display_name: string;
  avatar_url: string | null;
  plan: Plan;
  stripe_customer_id: string | null;
  generations_used_this_month: number;
  generations_reset_at: string;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  github_repo_full_name: string;
  github_repo_id: number;
  default_branch: string;
  is_public: boolean;
  custom_domain: string | null;
  created_at: string;
  updated_at: string;
}

export interface Release {
  id: string;
  project_id: string;
  version: string;
  title: string | null;
  published_at: string | null;
  is_draft: boolean;
  commit_range_start: string | null;
  commit_range_end: string | null;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface Entry {
  id: string;
  release_id: string;
  category: EntryCategory;
  title: string;
  description: string | null;
  sort_order: number;
  source_type: SourceType;
  source_ref: string | null;
  created_at: string;
}

/** Release with its entries (for queries) */
export interface ReleaseWithEntries extends Release {
  entries: Entry[];
}

/** Project with aggregate stats (for dashboard) */
export interface ProjectWithStats extends Project {
  release_count: number;
  view_count: number;
  last_release_date: string | null;
  last_version: string | null;
}

/** Plan limits */
export const PLAN_LIMITS: Record<Plan, { maxProjects: number; maxGenerationsPerMonth: number }> = {
  free: { maxProjects: 1, maxGenerationsPerMonth: 5 },
  pro: { maxProjects: Infinity, maxGenerationsPerMonth: Infinity },
  team: { maxProjects: Infinity, maxGenerationsPerMonth: Infinity },
};
