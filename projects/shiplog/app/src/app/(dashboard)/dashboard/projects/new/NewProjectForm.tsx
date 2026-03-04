"use client";

import { useState, useEffect, useTransition } from "react";
import {
  FolderGit2,
  Search,
  Check,
  Loader2,
  AlertCircle,
  Lock,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { fetchUserGitHubRepos } from "@/lib/actions/github";
import { createProject } from "@/lib/actions/projects";
import type { GitHubRepo } from "@/lib/github";

export function NewProjectForm() {
  const [search, setSearch] = useState("");
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    async function loadRepos() {
      setLoading(true);
      const result = await fetchUserGitHubRepos();
      if (result.error) {
        setError(result.error);
      } else {
        setRepos(result.repos);
      }
      setLoading(false);
    }
    loadRepos();
  }, []);

  const filtered = repos.filter((r) =>
    r.fullName.toLowerCase().includes(search.toLowerCase())
  );

  function handleConnect() {
    if (!selectedRepo) return;
    const slug = selectedRepo.name.toLowerCase().replace(/[^a-z0-9-]/g, "-");

    startTransition(async () => {
      try {
        await createProject({
          name: selectedRepo.name,
          slug,
          githubRepoFullName: selectedRepo.fullName,
          githubRepoId: selectedRepo.id,
          defaultBranch: selectedRepo.defaultBranch,
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to create project"
        );
      }
    });
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center py-16">
        <Loader2 size={24} className="animate-spin text-brand-500" />
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Loading your repositories...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-danger-200 bg-danger-50 px-4 py-3 text-sm text-danger-700 dark:border-danger-500/30 dark:bg-danger-500/10 dark:text-danger-400">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <Input
          placeholder="Search repositories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="max-h-96 space-y-2 overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
            No repositories found.
          </p>
        ) : (
          filtered.map((repo) => (
            <button
              key={repo.id}
              onClick={() => setSelectedRepo(repo)}
              className="w-full text-left"
            >
              <Card
                className={cn(
                  "flex items-center gap-3 p-4 transition-colors",
                  selectedRepo?.id === repo.id &&
                    "border-brand-500 bg-brand-50/50 dark:border-brand-400 dark:bg-brand-500/5"
                )}
              >
                <FolderGit2
                  size={18}
                  className={cn(
                    selectedRepo?.id === repo.id
                      ? "text-brand-600 dark:text-brand-400"
                      : "text-slate-400"
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                    {repo.fullName}
                  </p>
                  {repo.description && (
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {repo.description}
                    </p>
                  )}
                </div>
                {repo.isPrivate && <Lock size={12} className="text-slate-400" />}
                {selectedRepo?.id === repo.id && (
                  <Check
                    size={16}
                    className="text-brand-600 dark:text-brand-400"
                  />
                )}
              </Card>
            </button>
          ))
        )}
      </div>

      <Button
        disabled={!selectedRepo || isPending}
        onClick={handleConnect}
        className="w-full gap-2"
      >
        {isPending && <Loader2 size={16} className="animate-spin" />}
        Connect Repository
      </Button>

      <p className="text-center text-xs text-slate-400 dark:text-slate-500">
        ShipLog requests read-only access to your repositories. We never modify
        your code or push commits.
      </p>
    </div>
  );
}
