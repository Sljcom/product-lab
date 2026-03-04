import type { LucideIcon } from "lucide-react";
import {
  TrendingUp,
  TrendingDown,
  Sparkles,
  Circle,
  Coffee,
  Dumbbell,
  Wine,
  Monitor,
  Brain,
  UtensilsCrossed,
  Pill,
  Moon,
  BookOpen,
  Music,
  Heart,
  Droplets,
  Cigarette,
  Smartphone,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";
import type { Insight } from "@/types/insight";

interface InsightCardProps {
  insight: Insight;
  className?: string;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Coffee,
  Dumbbell,
  Wine,
  Monitor,
  Brain,
  UtensilsCrossed,
  Pill,
  Moon,
  BookOpen,
  Music,
  Heart,
  Droplets,
  Cigarette,
  Smartphone,
  TrendingUp,
  TrendingDown,
};

function resolveIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Circle;
}

export function InsightCard({ insight, className }: InsightCardProps) {
  const isCorrelation = insight.type === "correlation";
  const isRecommendation = insight.type === "recommendation";
  const isTrend = insight.type === "trend";
  const isPositive = insight.correlation?.direction === "positive";

  // Determine border color based on type
  const borderColor = isCorrelation
    ? isPositive
      ? "border-l-teal"
      : "border-l-rose-soft"
    : isTrend
      ? "border-l-lavender"
      : "border-l-amber";

  return (
    <Card
      className={cn(
        "border-l-4 space-y-3",
        borderColor,
        className
      )}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        {isCorrelation && insight.correlation && (() => {
          const HabitIcon = resolveIcon(insight.correlation.habitIcon);
          return (
            <div
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-xl",
                isPositive ? "bg-teal/10" : "bg-rose-soft/10"
              )}
            >
              <HabitIcon
                className={cn(
                  "size-4",
                  isPositive ? "text-teal" : "text-rose-soft"
                )}
              />
            </div>
          );
        })()}

        {isRecommendation && (
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber/10">
            <Sparkles className="size-4 text-amber" />
          </div>
        )}

        {isTrend && (
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-lavender/10">
            <TrendingUp className="size-4 text-lavender-light" />
          </div>
        )}

        {/* Content */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-moonlight">
              {insight.title}
            </h4>
            {isCorrelation && insight.correlation && (
              <div
                className={cn(
                  "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
                  isPositive
                    ? "bg-teal/10 text-teal"
                    : "bg-rose-soft/10 text-rose-soft"
                )}
              >
                {isPositive ? (
                  <TrendingUp className="size-3" />
                ) : (
                  <TrendingDown className="size-3" />
                )}
                <span>
                  {insight.correlation.coefficient > 0 ? "+" : ""}
                  {insight.correlation.coefficient.toFixed(2)}
                </span>
              </div>
            )}
          </div>

          <p className="text-sm leading-relaxed text-mist">
            {insight.description}
          </p>
        </div>
      </div>

      {/* Confidence bar (correlation only) */}
      {isCorrelation && insight.correlation && (
        <div className="flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-dusk-light">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                isPositive ? "bg-teal/60" : "bg-rose-soft/60"
              )}
              style={{
                width: `${Math.round(insight.correlation.confidence * 100)}%`,
              }}
            />
          </div>
          <span className="shrink-0 text-xs tabular-nums text-mist">
            {Math.round(insight.correlation.confidence * 100)}% confidence
          </span>
        </div>
      )}
    </Card>
  );
}
