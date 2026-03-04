"use client";

import Link from "next/link";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { GradeRing } from "@/components/GradeRing";
import { EmptyState } from "@/components/EmptyState";
import { formatDate } from "@/lib/utils";
import type { ScanHistoryItem } from "@/types/scan";

const DEMO_HISTORY: ScanHistoryItem[] = [
  {
    id: "demo-1",
    grade: "B+",
    score: 78,
    criticalCount: 0,
    warningCount: 3,
    safeCount: 5,
    sourceType: "paste",
    fileCount: 2,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "demo-2",
    grade: "C",
    score: 55,
    criticalCount: 2,
    warningCount: 4,
    safeCount: 3,
    sourceType: "paste",
    fileCount: 4,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "demo-3",
    grade: "A",
    score: 90,
    criticalCount: 0,
    warningCount: 1,
    safeCount: 7,
    sourceType: "paste",
    fileCount: 1,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

export default function HistoryPage() {
  const scans = DEMO_HISTORY;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-navy">Scan History</h1>
      <p className="mt-1 text-sm text-gray-500">
        All your past security scans in one place.
      </p>

      {scans.length === 0 ? (
        <div className="mt-12">
          <EmptyState
            variant="no-scans"
            title="No scans yet"
            description="Run your first security scan to start building your history."
            action={
              <Link href="/scan">
                <Button>
                  <Shield className="size-4" />
                  Run Your First Scan
                </Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 space-y-2">
          {scans.map((scan) => (
            <Link key={scan.id} href={`/report/${scan.id}`}>
              <div className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 transition-all hover:border-gray-300 hover:shadow-card">
                <GradeRing
                  grade={scan.grade}
                  score={scan.score}
                  size="sm"
                  animate={false}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {scan.fileCount} file{scan.fileCount !== 1 ? "s" : ""}{" "}
                    scanned
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {formatDate(scan.createdAt)} &middot;{" "}
                    {scan.sourceType === "paste" ? "Pasted code" : scan.sourceType}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {scan.criticalCount > 0 && (
                    <Badge variant="critical">
                      {scan.criticalCount} critical
                    </Badge>
                  )}
                  {scan.warningCount > 0 && (
                    <Badge variant="warning">
                      {scan.warningCount} warnings
                    </Badge>
                  )}
                  {scan.criticalCount === 0 && scan.warningCount === 0 && (
                    <Badge variant="safe">All clear</Badge>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
