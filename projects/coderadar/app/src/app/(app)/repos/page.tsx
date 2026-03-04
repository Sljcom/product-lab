"use client";

import { useState } from "react";
import {
  FolderGit2,
  Search,
  ScanLine,
  Lock,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import EmptyRepos from "@/components/icons/EmptyRepos";

interface MockRepo {
  id: number;
  name: string;
  fullName: string;
  isPrivate: boolean;
  language: string | null;
  updatedAt: string;
  connected: boolean;
}

const mockGitHubRepos: MockRepo[] = [
  {
    id: 1,
    name: "web-app",
    fullName: "acme-startup/web-app",
    isPrivate: false,
    language: "TypeScript",
    updatedAt: "2026-02-19T10:00:00Z",
    connected: true,
  },
  {
    id: 2,
    name: "api-server",
    fullName: "acme-startup/api-server",
    isPrivate: true,
    language: "TypeScript",
    updatedAt: "2026-02-18T15:00:00Z",
    connected: false,
  },
  {
    id: 3,
    name: "mobile-app",
    fullName: "acme-startup/mobile-app",
    isPrivate: false,
    language: "Dart",
    updatedAt: "2026-02-15T08:00:00Z",
    connected: false,
  },
  {
    id: 4,
    name: "landing-page",
    fullName: "acme-startup/landing-page",
    isPrivate: false,
    language: "TypeScript",
    updatedAt: "2026-02-10T12:00:00Z",
    connected: false,
  },
];

export default function ReposPage() {
  const [search, setSearch] = useState("");
  const filtered = mockGitHubRepos.filter((repo) =>
    repo.fullName.toLowerCase().includes(search.toLowerCase()),
  );

  const supportedLanguages = ["TypeScript", "JavaScript"];

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Repositories</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Connect GitHub repositories to start scanning
          </p>
        </div>
      </div>

      <div className="mt-6">
        <Input
          id="repo-search"
          placeholder="Search repositories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mt-6 space-y-3">
        {filtered.map((repo) => {
          const isSupported = supportedLanguages.includes(repo.language ?? "");
          return (
            <Card key={repo.id} className="p-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="rounded-lg bg-surface-elevated p-2 text-text-muted">
                    <FolderGit2 size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-text-primary">
                      {repo.fullName}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      {repo.isPrivate ? (
                        <span className="flex items-center gap-0.5">
                          <Lock size={10} /> Private
                        </span>
                      ) : (
                        <span className="flex items-center gap-0.5">
                          <Globe size={10} /> Public
                        </span>
                      )}
                      {repo.language && (
                        <>
                          <span>&middot;</span>
                          <span>{repo.language}</span>
                        </>
                      )}
                      <span>&middot;</span>
                      <span>
                        Updated{" "}
                        {new Intl.DateTimeFormat("en-US", {
                          month: "short",
                          day: "numeric",
                        }).format(new Date(repo.updatedAt))}
                      </span>
                    </div>
                  </div>
                </div>

                {repo.connected ? (
                  <span className="shrink-0 rounded-full bg-grade-a/10 px-3 py-1 text-xs font-medium text-grade-a">
                    Connected
                  </span>
                ) : isSupported ? (
                  <Button size="sm" variant="secondary">
                    <ScanLine size={14} />
                    Scan
                  </Button>
                ) : (
                  <span className="shrink-0 text-xs text-text-muted">
                    Coming soon
                  </span>
                )}
              </div>
            </Card>
          );
        })}

        {filtered.length === 0 && <EmptyRepos className="py-12" />}
      </div>
    </div>
  );
}
