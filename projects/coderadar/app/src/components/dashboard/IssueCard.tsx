"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  CircleX,
  AlertTriangle,
  AlertCircle,
  Info,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import Badge from "@/components/ui/Badge";
import type { Severity } from "@/lib/utils/grades";
import type { Finding } from "@/types/scan";

interface IssueCardProps {
  finding: Finding;
}

const severityLabels: Record<Severity, string> = {
  critical: "CRITICAL",
  high: "HIGH",
  medium: "MEDIUM",
  low: "LOW",
};

const severityIcons: Record<Severity, React.ReactNode> = {
  critical: <CircleX size={16} />,
  high: <AlertTriangle size={16} />,
  medium: <AlertCircle size={16} />,
  low: <Info size={16} />,
};

const severityBorders: Record<Severity, string> = {
  critical: "border-l-severity-critical",
  high: "border-l-severity-high",
  medium: "border-l-severity-medium",
  low: "border-l-severity-low",
};

function IssueCard({ finding }: IssueCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={cn(
        "rounded-xl border border-surface-border bg-surface-card border-l-4",
        severityBorders[finding.severity],
      )}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-start gap-3 p-4 text-left"
      >
        <div className="mt-0.5">
          <Badge
            variant="severity"
            severity={finding.severity}
            pulse={finding.severity === "critical"}
          >
            {severityIcons[finding.severity]}
            <span className="ml-1">{severityLabels[finding.severity]}</span>
          </Badge>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-text-primary">
            {finding.title}
          </p>
          {!expanded && (
            <p className="mt-1 truncate text-xs text-text-muted">
              {finding.businessImpact}
            </p>
          )}
        </div>
        <div className="text-text-muted">
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {expanded && (
        <div className="border-t border-surface-border-subtle px-4 pb-4 pt-3">
          <p className="text-sm text-text-secondary">{finding.description}</p>

          <div className="mt-3 rounded-lg bg-surface-bg p-3">
            <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Business Impact
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              {finding.businessImpact}
            </p>
          </div>

          <div className="mt-3 rounded-lg bg-surface-bg p-3">
            <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Recommended Action
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              {finding.recommendation}
            </p>
          </div>

          {finding.filePath && (
            <div className="mt-3 flex items-center gap-1.5 text-xs text-text-muted">
              <MapPin size={12} />
              <code className="font-mono">
                {finding.filePath}
                {finding.lineNumber ? `:${finding.lineNumber}` : ""}
              </code>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default IssueCard;
