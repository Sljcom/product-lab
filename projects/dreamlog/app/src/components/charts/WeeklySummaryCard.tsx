import {
  TrendingUp,
  TrendingDown,
  CalendarCheck,
  Flame,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";
import { formatShortDate } from "@/lib/utils/dates";
import type { WeeklySummary } from "@/types/insight";

interface WeeklySummaryCardProps {
  summary: WeeklySummary;
}

function getQualityColor(quality: number): string {
  if (quality >= 8) return "text-mint";
  if (quality >= 5) return "text-amber";
  return "text-coral";
}

function getQualityBgColor(quality: number): string {
  if (quality >= 8) return "bg-mint/10";
  if (quality >= 5) return "bg-amber/10";
  return "bg-coral/10";
}

function getQualityLabel(quality: number): string {
  if (quality >= 9) return "Excellent";
  if (quality >= 8) return "Great";
  if (quality >= 6) return "Good";
  if (quality >= 5) return "Fair";
  if (quality >= 3) return "Poor";
  return "Very Poor";
}

export function WeeklySummaryCard({ summary }: WeeklySummaryCardProps) {
  const qualityRounded = Math.round(summary.averageQuality * 10) / 10;

  return (
    <Card className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-mist">Weekly Summary</h3>
          <p className="text-[11px] text-mist/60">
            {formatShortDate(summary.weekStart)} &ndash;{" "}
            {formatShortDate(summary.weekEnd)}
          </p>
        </div>
        {summary.streakDays > 0 && (
          <div className="flex items-center gap-1.5 rounded-full bg-peach/10 px-3 py-1">
            <Flame className="size-3.5 text-peach" />
            <span className="text-xs font-bold text-peach">
              {summary.streakDays} day streak
            </span>
          </div>
        )}
      </div>

      {/* Hero Quality Score */}
      <div className="flex flex-col items-center gap-1 py-2">
        <div
          className={cn(
            "flex size-20 items-center justify-center rounded-2xl",
            getQualityBgColor(qualityRounded)
          )}
        >
          <span
            className={cn(
              "text-4xl font-extrabold tabular-nums tracking-tight",
              getQualityColor(qualityRounded)
            )}
          >
            {qualityRounded.toFixed(1)}
          </span>
        </div>
        <span
          className={cn(
            "text-sm font-semibold",
            getQualityColor(qualityRounded)
          )}
        >
          {getQualityLabel(qualityRounded)}
        </span>
        <span className="text-[11px] text-mist/60">Average Sleep Quality</span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col items-center gap-1 rounded-xl bg-dusk-light/40 px-3 py-3">
          <CalendarCheck className="size-4 text-lavender-light" />
          <span className="text-lg font-bold tabular-nums text-moonlight">
            {summary.totalLogs}
          </span>
          <span className="text-[10px] text-mist">Nights Logged</span>
        </div>
        <div className="flex flex-col items-center gap-1 rounded-xl bg-dusk-light/40 px-3 py-3">
          <span className="text-lg font-bold tabular-nums text-lavender-light">
            {summary.averageRestedness.toFixed(1)}
          </span>
          <span className="text-[10px] text-mist">Avg Restedness</span>
        </div>
        <div className="flex flex-col items-center gap-1 rounded-xl bg-dusk-light/40 px-3 py-3">
          <Flame className="size-4 text-peach" />
          <span className="text-lg font-bold tabular-nums text-moonlight">
            {summary.streakDays}
          </span>
          <span className="text-[10px] text-mist">Streak Days</span>
        </div>
      </div>

      {/* Best / Worst Nights */}
      {(summary.bestNight || summary.worstNight) && (
        <div className="flex gap-3">
          {summary.bestNight && (
            <div className="flex flex-1 items-center gap-3 rounded-xl bg-teal/8 px-3.5 py-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-teal/15">
                <TrendingUp className="size-4 text-teal" />
              </div>
              <div>
                <div className="text-[11px] font-medium text-teal">
                  Best Night
                </div>
                <div className="text-sm font-bold text-moonlight">
                  {summary.bestNight.quality}/10
                </div>
                <div className="text-[10px] text-mist/60">
                  {formatShortDate(summary.bestNight.date)}
                </div>
              </div>
            </div>
          )}
          {summary.worstNight && (
            <div className="flex flex-1 items-center gap-3 rounded-xl bg-coral/8 px-3.5 py-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-coral/15">
                <TrendingDown className="size-4 text-coral" />
              </div>
              <div>
                <div className="text-[11px] font-medium text-coral">
                  Worst Night
                </div>
                <div className="text-sm font-bold text-moonlight">
                  {summary.worstNight.quality}/10
                </div>
                <div className="text-[10px] text-mist/60">
                  {formatShortDate(summary.worstNight.date)}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Habit Badges */}
      {(summary.topPositiveHabit || summary.topNegativeHabit) && (
        <div className="flex flex-wrap items-center gap-2 border-t border-dusk-light/40 pt-4">
          {summary.topPositiveHabit && (
            <Badge variant="success">
              <ThumbsUp className="size-3" />
              {summary.topPositiveHabit}
            </Badge>
          )}
          {summary.topNegativeHabit && (
            <Badge variant="danger">
              <ThumbsDown className="size-3" />
              {summary.topNegativeHabit}
            </Badge>
          )}
        </div>
      )}
    </Card>
  );
}
