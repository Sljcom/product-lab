"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getRepoCommits, type GitHubCommit } from "@/lib/github";
import { PLAN_LIMITS, type EntryCategory } from "@/lib/database.types";

export interface GeneratedEntry {
  category: EntryCategory;
  title: string;
  description: string;
  sourceRef: string | null;
}

interface GenerateResult {
  entries: GeneratedEntry[];
  commitCount: number;
  error?: string;
}

/** Generate changelog entries from commits using AI */
export async function generateChangelog(
  repoFullName: string,
  sinceDate: string,
  _accessToken: string
): Promise<GenerateResult> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  // Check generation limits
  const { data: profile } = await supabase
    .from("profiles")
    .select("plan, generations_used_this_month, generations_reset_at")
    .eq("id", user.id)
    .single();

  if (!profile) throw new Error("Profile not found");

  const plan = profile.plan as keyof typeof PLAN_LIMITS;
  const limits = PLAN_LIMITS[plan];

  const resetAt = new Date(profile.generations_reset_at as string);
  const now = new Date();
  const needsReset =
    resetAt.getMonth() !== now.getMonth() ||
    resetAt.getFullYear() !== now.getFullYear();

  const usedThisMonth = needsReset
    ? 0
    : (profile.generations_used_this_month as number);

  if (usedThisMonth >= limits.maxGenerationsPerMonth) {
    return {
      entries: [],
      commitCount: 0,
      error: `Generation limit reached (${limits.maxGenerationsPerMonth}/month). Upgrade your plan for unlimited generations.`,
    };
  }

  // Get GitHub token from session
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.provider_token;

  if (!token) {
    return {
      entries: [],
      commitCount: 0,
      error: "GitHub token not available. Please log out and log back in.",
    };
  }

  // Fetch commits from GitHub
  let commits: GitHubCommit[];
  try {
    commits = await getRepoCommits(token, repoFullName, {
      since: new Date(sinceDate).toISOString(),
    });
  } catch {
    return {
      entries: [],
      commitCount: 0,
      error: "Failed to fetch commits from GitHub. Make sure the repository is accessible.",
    };
  }

  if (commits.length === 0) {
    return {
      entries: [],
      commitCount: 0,
      error: "No commits found in the selected date range.",
    };
  }

  // Generate changelog entries using AI
  const entries = await categorizeCommitsWithAI(commits);

  // Increment generation counter
  await supabase
    .from("profiles")
    .update({
      generations_used_this_month: needsReset ? 1 : usedThisMonth + 1,
      ...(needsReset ? { generations_reset_at: now.toISOString() } : {}),
    })
    .eq("id", user.id);

  return { entries, commitCount: commits.length };
}

/** Use Claude API to categorize and summarize commits */
async function categorizeCommitsWithAI(
  commits: GitHubCommit[]
): Promise<GeneratedEntry[]> {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  const commitList = commits
    .map((c) => `- ${c.sha.slice(0, 7)}: ${c.message.split("\n")[0]}`)
    .join("\n");

  const prompt = `You are a changelog generator. Given the following git commits, generate a structured changelog.

Group related commits into meaningful changelog entries. Each entry should be user-facing and written in clear, non-technical language when possible.

Categories: feature, fix, improvement, breaking, removed, security

Rules:
- Merge related commits into single entries (don't list every commit separately)
- Skip trivial commits (dependency bumps, merge commits, formatting-only changes)
- Write titles as short imperative sentences (e.g., "Add dark mode support")
- Write descriptions that explain the user impact (1-2 sentences)
- Return valid JSON only, no markdown

Commits:
${commitList}

Respond with a JSON array of objects with fields: category, title, description, sourceRef (comma-separated short SHAs).`;

  if (!apiKey) {
    return categorizeCommitsFallback(commits);
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5-20250929",
        max_tokens: 2048,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) return categorizeCommitsFallback(commits);

    const result = await response.json();
    const text =
      (
        result.content as Array<{ type: string; text: string }> | undefined
      )?.[0]?.text ?? "[]";

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) return categorizeCommitsFallback(commits);

    const parsed = JSON.parse(jsonMatch[0]) as Array<{
      category: string;
      title: string;
      description: string;
      sourceRef: string;
    }>;

    const validCategories: EntryCategory[] = [
      "feature",
      "fix",
      "improvement",
      "breaking",
      "removed",
      "security",
    ];

    return parsed
      .filter((e) => validCategories.includes(e.category as EntryCategory))
      .map((e) => ({
        category: e.category as EntryCategory,
        title: e.title,
        description: e.description,
        sourceRef: e.sourceRef || null,
      }));
  } catch {
    return categorizeCommitsFallback(commits);
  }
}

/** Simple heuristic fallback when no AI API key is available */
function categorizeCommitsFallback(
  commits: GitHubCommit[]
): GeneratedEntry[] {
  const entries: GeneratedEntry[] = [];
  const seen = new Set<string>();

  for (const commit of commits) {
    const firstLine = commit.message.split("\n")[0] ?? "";
    const msg = firstLine.toLowerCase();

    if (msg.startsWith("merge") || msg.startsWith("chore:") || msg.startsWith("ci:"))
      continue;

    const key = msg.slice(0, 40);
    if (seen.has(key)) continue;
    seen.add(key);

    let category: EntryCategory = "improvement";
    if (msg.includes("feat") || msg.includes("add")) category = "feature";
    else if (msg.includes("fix") || msg.includes("bug")) category = "fix";
    else if (msg.includes("break")) category = "breaking";
    else if (msg.includes("remov") || msg.includes("delet")) category = "removed";
    else if (msg.includes("secur") || msg.includes("vuln") || msg.includes("cve"))
      category = "security";

    let title = firstLine;
    title = title.replace(
      /^(feat|fix|chore|docs|refactor|perf|test|ci|build|style)(\(.+?\))?:\s*/i,
      ""
    );
    title = title.charAt(0).toUpperCase() + title.slice(1);

    entries.push({
      category,
      title,
      description: "",
      sourceRef: commit.sha.slice(0, 7),
    });
  }

  return entries.slice(0, 20);
}
