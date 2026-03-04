"use client";

import Link from "next/link";
import { Plus, FolderGit2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { DEMO_REPO, DEMO_SCAN } from "@/lib/demo-data";
import { scoreToGrade, getGradeInfo, getScoreHex } from "@/lib/utils/grades";

export default function DashboardPage() {
  // In production, fetch repos and latest scans from Supabase
  const repos = [DEMO_REPO];
  const latestScan = DEMO_SCAN;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Overview of your connected repositories
          </p>
        </div>
        <Link href="/repos">
          <Button size="sm">
            <Plus size={16} />
            Add Repo
          </Button>
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo) => {
          const score = latestScan.shipConfidenceScore ?? 0;
          const grade = scoreToGrade(score);
          const info = getGradeInfo(grade);
          const color = getScoreHex(score);

          return (
            <Link key={repo.id} href={`/dashboard/${repo.id}`}>
              <Card hover className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-surface-elevated p-2 text-text-muted">
                      <FolderGit2 size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary">
                        {repo.fullName}
                      </p>
                      <p className="text-xs text-text-muted">
                        {repo.language} &middot;{" "}
                        {repo.isPrivate ? "Private" : "Public"}
                      </p>
                    </div>
                  </div>
                  <div
                    className="score-display text-3xl"
                    style={{ color }}
                  >
                    {score}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-text-muted">
                  <span>
                    Last scan:{" "}
                    {repo.lastScannedAt
                      ? new Intl.DateTimeFormat("en-US", {
                          month: "short",
                          day: "numeric",
                        }).format(new Date(repo.lastScannedAt))
                      : "Never"}
                  </span>
                  <span className={info.textColor}>{info.label}</span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
