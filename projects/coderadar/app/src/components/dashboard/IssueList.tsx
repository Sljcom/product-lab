"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import IssueCard from "@/components/dashboard/IssueCard";
import type { Finding } from "@/types/scan";
import type { Severity } from "@/lib/utils/grades";

interface IssueListProps {
  findings: Finding[];
}

const severityOrder: Severity[] = ["critical", "high", "medium", "low"];

function IssueList({ findings }: IssueListProps) {
  const [filter, setFilter] = useState<Severity | "all">("all");

  const filtered =
    filter === "all"
      ? findings
      : findings.filter((f) => f.severity === filter);

  const sorted = [...filtered].sort((a, b) => {
    return severityOrder.indexOf(a.severity) - severityOrder.indexOf(b.severity);
  });

  const counts = {
    all: findings.length,
    critical: findings.filter((f) => f.severity === "critical").length,
    high: findings.filter((f) => f.severity === "high").length,
    medium: findings.filter((f) => f.severity === "medium").length,
    low: findings.filter((f) => f.severity === "low").length,
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["all", ...severityOrder] as const).map((sev) => (
          <button
            key={sev}
            onClick={() => setFilter(sev)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              filter === sev
                ? "bg-radar-600/10 text-radar-400"
                : "text-text-muted hover:bg-surface-elevated hover:text-text-secondary",
            )}
          >
            {sev === "all" ? "All" : sev.charAt(0).toUpperCase() + sev.slice(1)}{" "}
            ({counts[sev]})
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {sorted.map((finding) => (
          <IssueCard key={finding.id} finding={finding} />
        ))}
        {sorted.length === 0 && (
          <div className="py-12 text-center text-sm text-text-muted">
            No issues found for this filter.
          </div>
        )}
      </div>
    </div>
  );
}

export default IssueList;
