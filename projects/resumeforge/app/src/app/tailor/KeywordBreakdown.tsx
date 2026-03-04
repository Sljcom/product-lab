"use client";

import Badge from "@/components/ui/Badge";
import type { KeywordAnalysis } from "@/types/database";

interface KeywordBreakdownProps {
  keywords: KeywordAnalysis | null;
}

function KeywordBreakdown({ keywords }: KeywordBreakdownProps) {
  if (!keywords) return null;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
        Keyword Analysis
      </h3>

      <div className="space-y-4">
        {keywords.matched.length > 0 && (
          <KeywordGroup
            label="Matched"
            count={keywords.matched.length}
            keywords={keywords.matched}
            variant="success"
          />
        )}
        {keywords.added.length > 0 && (
          <KeywordGroup
            label="Added by Tailoring"
            count={keywords.added.length}
            keywords={keywords.added}
            variant="info"
          />
        )}
        {keywords.missing.length > 0 && (
          <KeywordGroup
            label="Still Missing"
            count={keywords.missing.length}
            keywords={keywords.missing}
            variant="danger"
          />
        )}
      </div>
    </div>
  );
}

function KeywordGroup({
  label,
  count,
  keywords,
  variant,
}: {
  label: string;
  count: number;
  keywords: string[];
  variant: "success" | "info" | "danger";
}) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-gray-700">
        {label} ({count})
      </p>
      <div className="flex flex-wrap gap-1.5">
        {keywords.map((kw) => (
          <Badge key={kw} variant={variant}>
            {kw}
          </Badge>
        ))}
      </div>
    </div>
  );
}

export default KeywordBreakdown;
