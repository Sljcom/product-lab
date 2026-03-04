"use client";

import Link from "next/link";
import {
  Shield,
  Package,
  Wrench,
  FlaskConical,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Card } from "@/components/ui/Card";
import type { Grade, Severity } from "@/lib/utils/grades";
import { getGradeInfo } from "@/lib/utils/grades";
import type { ScanCategory } from "@/types/scan";

interface GradeCardProps {
  category: ScanCategory;
  grade: Grade;
  score: number;
  previousScore?: number | null;
  findingCount: number;
  repoId: string;
}

const categoryIcons: Record<ScanCategory, React.ReactNode> = {
  security: <Shield size={24} strokeWidth={1.75} />,
  dependencies: <Package size={24} strokeWidth={1.75} />,
  maintainability: <Wrench size={24} strokeWidth={1.75} />,
  "test-coverage": <FlaskConical size={24} strokeWidth={1.75} />,
};

const categoryLabels: Record<ScanCategory, string> = {
  security: "Security",
  dependencies: "Dependencies",
  maintainability: "Maintainability",
  "test-coverage": "Test Coverage",
};

function GradeCard({
  category,
  grade,
  score,
  previousScore,
  findingCount,
  repoId,
}: GradeCardProps) {
  const info = getGradeInfo(grade);
  const delta =
    previousScore !== null && previousScore !== undefined
      ? score - previousScore
      : null;
  const progressWidth = `${Math.max(0, Math.min(100, score))}%`;

  return (
    <Link href={`/dashboard/${repoId}/${category}`}>
      <Card hover className={cn("p-5 cursor-pointer", info.borderColor)}>
        <div className="flex items-start justify-between">
          <div
            className={cn(
              "grade-display text-5xl",
              info.textColor,
              `shadow-lg ${info.glowColor}`,
            )}
          >
            {grade}
          </div>
          <div className={cn("text-text-muted", info.textColor)}>
            {categoryIcons[category]}
          </div>
        </div>

        <p className="mt-2 text-sm font-semibold text-text-primary">
          {categoryLabels[category]}
        </p>

        {/* Progress bar */}
        <div className="mt-3 flex items-center gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-surface-elevated">
            <div
              className={cn("h-full rounded-full transition-all duration-500")}
              style={{
                width: progressWidth,
                backgroundColor: getGradeHex(grade),
              }}
            />
          </div>
          <span className="font-mono text-xs font-bold text-text-secondary">
            {score}/100
          </span>
        </div>

        {/* Footer info */}
        <div className="mt-3 flex items-center justify-between text-xs text-text-muted">
          <span>
            {findingCount} {findingCount === 1 ? "issue" : "issues"}
          </span>
          {delta !== null && (
            <span
              className={cn(
                "flex items-center gap-0.5 font-medium",
                delta > 0 && "text-grade-a",
                delta < 0 && "text-grade-f",
                delta === 0 && "text-text-muted",
              )}
            >
              {delta > 0 && <TrendingUp size={12} />}
              {delta < 0 && <TrendingDown size={12} />}
              {delta === 0 && <Minus size={12} />}
              {delta > 0 ? "+" : ""}
              {delta} pts
            </span>
          )}
        </div>
      </Card>
    </Link>
  );
}

function getGradeHex(grade: Grade): string {
  const map: Record<Grade, string> = {
    A: "#10B981",
    B: "#06B6D4",
    C: "#F59E0B",
    D: "#F97316",
    F: "#EF4444",
  };
  return map[grade];
}

export default GradeCard;
