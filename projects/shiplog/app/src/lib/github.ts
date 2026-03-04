import { Octokit } from "octokit";

/** Create an Octokit client using the user's GitHub access token from Supabase */
export function createOctokit(accessToken: string) {
  return new Octokit({ auth: accessToken });
}

export interface GitHubRepo {
  id: number;
  fullName: string;
  name: string;
  description: string | null;
  isPrivate: boolean;
  defaultBranch: string;
}

/** Fetch the user's GitHub repositories */
export async function getUserRepos(
  accessToken: string
): Promise<GitHubRepo[]> {
  const octokit = createOctokit(accessToken);

  const { data } = await octokit.rest.repos.listForAuthenticatedUser({
    sort: "pushed",
    per_page: 100,
    type: "owner",
  });

  return data.map((repo) => ({
    id: repo.id,
    fullName: repo.full_name,
    name: repo.name,
    description: repo.description,
    isPrivate: repo.private,
    defaultBranch: repo.default_branch,
  }));
}

export interface GitHubCommit {
  sha: string;
  message: string;
  author: string;
  date: string;
  url: string;
}

/** Fetch commits for a repo between two dates or since a date */
export async function getRepoCommits(
  accessToken: string,
  repoFullName: string,
  options: { since?: string; until?: string; sha?: string }
): Promise<GitHubCommit[]> {
  const octokit = createOctokit(accessToken);
  const [owner, repo] = repoFullName.split("/");

  if (!owner || !repo) throw new Error("Invalid repo name");

  const { data } = await octokit.rest.repos.listCommits({
    owner,
    repo,
    since: options.since,
    until: options.until,
    sha: options.sha,
    per_page: 100,
  });

  return data.map((commit) => ({
    sha: commit.sha,
    message: commit.commit.message,
    author: commit.commit.author?.name ?? "Unknown",
    date: commit.commit.author?.date ?? "",
    url: commit.html_url,
  }));
}
