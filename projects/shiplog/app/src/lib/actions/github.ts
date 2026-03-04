"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getUserRepos, type GitHubRepo } from "@/lib/github";

/** Fetch the current user's GitHub repos via their OAuth token */
export async function fetchUserGitHubRepos(): Promise<{
  repos: GitHubRepo[];
  error?: string;
}> {
  const supabase = await createServerSupabaseClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    return { repos: [], error: "Not authenticated" };
  }

  const token = session.provider_token;
  if (!token) {
    return {
      repos: [],
      error: "GitHub token not available. Please log out and log back in.",
    };
  }

  try {
    const repos = await getUserRepos(token);
    return { repos };
  } catch {
    return {
      repos: [],
      error: "Failed to fetch repositories from GitHub.",
    };
  }
}
