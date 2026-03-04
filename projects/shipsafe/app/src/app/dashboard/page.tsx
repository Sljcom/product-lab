"use client";

import Link from "next/link";
import {
  Shield,
  TrendingUp,
  BarChart3,
  ArrowRight,
  Plus,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { GradeRing } from "@/components/GradeRing";
import { EmptyState } from "@/components/EmptyState";
import { formatRelativeTime } from "@/lib/utils";
import type { ScanHistoryItem } from "@/types/scan";

// Demo data for MVP — will be replaced with Supabase queries
const DEMO_SCANS: ScanHistoryItem[] = [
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

function StatCard({
  icon: Icon,
  label,
  value,
  trend,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  trend?: string;
}) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-subtle">
          <Icon className="size-5 text-indigo" />
        </div>
        {trend && (
          <Badge variant="safe" size="sm">
            {trend}
          </Badge>
        )}
      </div>
      <p className="mt-3 text-2xl font-bold text-navy">{value}</p>
      <p className="mt-0.5 text-sm text-gray-500">{label}</p>
    </Card>
  );
}

export default function DashboardPage() {
  const scans = DEMO_SCANS;
  const hasScans = scans.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Your security overview at a glance.
          </p>
        </div>
        <Link href="/scan">
          <Button>
            <Plus className="size-4" />
            New Scan
          </Button>
        </Link>
      </div>

      {/* Plan status */}
      <div className="mt-6 flex items-center gap-3 rounded-xl border border-indigo-subtle bg-indigo-subtle/30 px-4 py-3">
        <Shield className="size-5 text-indigo" />
        <div className="flex-1">
          <span className="text-sm font-medium text-navy">Free Plan</span>
          <span className="ml-2 text-sm text-gray-500">
            2 of 3 scans remaining this month
          </span>
        </div>
        <Link href="/pricing">
          <Button variant="ghost" size="sm">
            Upgrade
            <ArrowRight className="size-3.5" />
          </Button>
        </Link>
      </div>

      {hasScans ? (
        <>
          {/* Stats */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <StatCard
              icon={BarChart3}
              label="Total scans"
              value={String(scans.length)}
            />
            <StatCard
              icon={TrendingUp}
              label="Average score"
              value={`${Math.round(scans.reduce((s, scan) => s + scan.score, 0) / scans.length)}%`}
              trend="+12%"
            />
            <StatCard
              icon={Shield}
              label="Issues found"
              value={String(
                scans.reduce(
                  (s, scan) => s + scan.criticalCount + scan.warningCount,
                  0
                )
              )}
            />
          </div>

          {/* Recent scans */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-navy">Recent Scans</h2>
              <Link href="/dashboard/history">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="size-3.5" />
                </Button>
              </Link>
            </div>
            <div className="mt-3 space-y-2">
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
                        {scan.fileCount} file
                        {scan.fileCount !== 1 ? "s" : ""} scanned
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">
                        {formatRelativeTime(scan.createdAt)}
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
                      {scan.criticalCount === 0 &&
                        scan.warningCount === 0 && (
                          <Badge variant="safe">All clear</Badge>
                        )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="mt-12">
          <EmptyState
            variant="no-scans"
            title="No scans yet"
            description="Run your first security scan to see your dashboard come to life."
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
      )}
    </div>
  );
}
