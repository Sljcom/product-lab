"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Share2,
  RotateCcw,
  FileCode,
} from "lucide-react";
import Link from "next/link";
import { GradeRing } from "@/components/GradeRing";
import { FindingCard } from "@/components/FindingCard";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn, formatDate } from "@/lib/utils";
import type { ScanResult, Severity } from "@/types/scan";

type FilterTab = "all" | Severity;

const FILTER_TABS: { value: FilterTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "critical", label: "Critical" },
  { value: "warning", label: "Warnings" },
  { value: "info", label: "Passed" },
];

function ReportSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="flex flex-col items-center gap-4">
        <Skeleton className="size-32 rounded-full" />
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>
      <div className="mt-8 space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}

function loadScanResult(id: string): ScanResult | null {
  if (typeof window === "undefined") return null;
  const stored = sessionStorage.getItem(`scan-${id}`);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ScanResult;
  } catch {
    return null;
  }
}

export default function ReportPage() {
  const params = useParams<{ id: string }>();
  const [result] = useState<ScanResult | null>(() => loadScanResult(params.id));
  const [loading] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  if (loading) return <ReportSkeleton />;

  if (!result) {
    return (
      <div className="py-20">
        <EmptyState
          variant="not-found"
          title="Report not found"
          description="This scan report doesn't exist or has expired."
          action={
            <Link href="/scan">
              <Button>Run a New Scan</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const filteredFindings =
    activeFilter === "all"
      ? result.findings
      : result.findings.filter((f) => f.severity === activeFilter);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <GradeRing grade={result.grade} score={result.score} size="lg" />

          <h1 className="mt-4 text-2xl font-bold text-navy">
            Security Report Card
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Scanned {result.fileCount} file{result.fileCount !== 1 ? "s" : ""}{" "}
            on {formatDate(result.createdAt)}
          </p>

          {/* Summary stats */}
          <div className="mt-6 flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <AlertCircle className="size-4 text-critical" />
              <span className="text-sm font-medium text-gray-700">
                {result.criticalCount} critical
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <AlertTriangle className="size-4 text-warning" />
              <span className="text-sm font-medium text-gray-700">
                {result.warningCount} warnings
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="size-4 text-safe" />
              <span className="text-sm font-medium text-gray-700">
                {result.safeCount} passed
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <Link href="/scan">
            <Button variant="secondary" size="sm">
              <RotateCcw className="size-4" />
              Scan Again
            </Button>
          </Link>
          <Button
            variant="secondary"
            size="sm"
            onClick={async () => {
              await navigator.clipboard.writeText(window.location.href);
            }}
          >
            <Share2 className="size-4" />
            Share Report
          </Button>
        </div>

        {/* Filter tabs */}
        <div className="mt-8 flex items-center gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1">
          {FILTER_TABS.map((tab) => {
            const count =
              tab.value === "all"
                ? result.findings.length
                : result.findings.filter((f) => f.severity === tab.value)
                    .length;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={cn(
                  "flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  activeFilter === tab.value
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                )}
              >
                {tab.label}{" "}
                <span className="ml-1 text-xs text-gray-400">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Findings list */}
        <div className="mt-4 space-y-3">
          {filteredFindings.length === 0 ? (
            <EmptyState
              variant="all-clear"
              title="Nothing to see here"
              description={
                activeFilter === "all"
                  ? "Your code passed all checks!"
                  : `No ${activeFilter} findings in this scan.`
              }
            />
          ) : (
            filteredFindings.map((finding, index) => (
              <motion.div
                key={finding.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <FindingCard
                  finding={finding}
                  defaultOpen={
                    finding.severity === "critical" && index < 3
                  }
                />
              </motion.div>
            ))
          )}
        </div>

        {/* CTA for non-authenticated users */}
        <Card className="mt-8 text-center">
          <FileCode className="mx-auto size-8 text-indigo" />
          <h3 className="mt-3 text-lg font-semibold text-navy">
            Want to track your security over time?
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            Create a free account to save reports, view score trends, and get
            unlimited scans.
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Link href="/pricing">
              <Button size="sm">View Plans</Button>
            </Link>
            <Link href="/scan">
              <Button variant="secondary" size="sm">
                Scan More Code
              </Button>
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
