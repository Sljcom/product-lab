"use client";

import { use } from "react";
import { Clock, RefreshCw } from "lucide-react";
import ShipConfidenceScore from "@/components/dashboard/ShipConfidenceScore";
import GradeGrid from "@/components/dashboard/GradeGrid";
import TrendSparkline from "@/components/dashboard/TrendSparkline";
import IssueList from "@/components/dashboard/IssueList";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import {
  DEMO_REPO,
  DEMO_SCAN,
  getDemoCategories,
  DEMO_TREND_DATA,
} from "@/lib/demo-data";

interface PageProps {
  params: Promise<{ repoId: string }>;
}

export default function RepoDashboardPage({ params }: PageProps) {
  const { repoId } = use(params);
  // In production, fetch scan data from Supabase by repoId
  const repo = DEMO_REPO;
  const scan = DEMO_SCAN;
  const categories = getDemoCategories();
  const allFindings = categories.flatMap((c) => c.findings);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            {repo.fullName}
          </h1>
          <div className="mt-1 flex items-center gap-3 text-xs text-text-muted">
            <span className="flex items-center gap-1">
              <Clock size={12} />
              Last scanned:{" "}
              {scan.completedAt
                ? new Intl.DateTimeFormat("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                  }).format(new Date(scan.completedAt))
                : "N/A"}
            </span>
            <span>&middot;</span>
            <span>
              {scan.scanDurationMs
                ? `${(scan.scanDurationMs / 1000).toFixed(1)}s`
                : ""}
            </span>
          </div>
        </div>
        <Button size="sm" variant="secondary">
          <RefreshCw size={14} />
          Rescan
        </Button>
      </div>

      {/* Ship Confidence Score + Trend */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="flex items-center justify-center p-8 lg:col-span-1">
          <ShipConfidenceScore
            score={scan.shipConfidenceScore ?? 0}
            previousScore={55}
          />
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <h2 className="text-sm font-semibold text-text-primary">
              Score Trend
            </h2>
          </CardHeader>
          <CardContent>
            <TrendSparkline data={DEMO_TREND_DATA} height={120} />
          </CardContent>
        </Card>
      </div>

      {/* Summary */}
      {scan.summaryText && (
        <Card>
          <CardContent>
            <h2 className="text-sm font-semibold text-text-primary">
              Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {scan.summaryText}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Grade Cards */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">
          Category Grades
        </h2>
        <GradeGrid categories={categories} repoId={repoId} />
      </div>

      {/* All Issues */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">
          All Issues ({allFindings.length})
        </h2>
        <IssueList findings={allFindings} />
      </div>
    </div>
  );
}
