import { useState, useEffect } from "react";
import { Clock, Eye, Shield, TrendingUp } from "lucide-react";
import type { DailyData, Category } from "../../shared/types.ts";
import { getWeekData } from "../../shared/storage-api.ts";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../../shared/constants.ts";
import EmptyStateIllustration from "../../components/illustrations/EmptyStateIllustration.tsx";

function formatTime(seconds: number): string {
  if (seconds < 60) return "0m";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours === 0) return `${minutes}m`;
  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

function DashboardPage() {
  const [weekData, setWeekData] = useState<DailyData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getWeekData().then((data) => {
      setWeekData(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-48 animate-pulse rounded-xl bg-surface" />
        <div className="h-48 animate-pulse rounded-xl bg-surface" />
      </div>
    );
  }

  const totalWeekSeconds = weekData.reduce(
    (sum, d) => sum + d.totalSeconds,
    0
  );
  const totalBreaksTaken = weekData.reduce(
    (sum, d) => sum + d.breaks.taken,
    0
  );
  const totalBreaksSuggested = weekData.reduce(
    (sum, d) => sum + d.breaks.suggested,
    0
  );
  const totalFocusSessions = weekData.reduce(
    (sum, d) => sum + d.focusSessions.length,
    0
  );
  const avgDailySeconds = Math.round(totalWeekSeconds / 7);
  const maxDailySeconds = Math.max(...weekData.map((d) => d.totalSeconds), 1);

  const hasData = totalWeekSeconds > 0;

  if (!hasData) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <EmptyStateIllustration className="mb-6 h-32 w-32" />
        <h2 className="font-heading text-lg font-semibold text-text">
          No data yet
        </h2>
        <p className="mt-2 max-w-sm text-sm text-text-secondary">
          Browse the web for a while and come back here to see your weekly
          screen time insights and trends.
        </p>
      </div>
    );
  }

  // Aggregate weekly category totals
  const weekCategories: Record<Category, number> = {
    work: 0,
    social: 0,
    entertainment: 0,
    news: 0,
    shopping: 0,
    other: 0,
  };
  for (const day of weekData) {
    for (const [cat, sec] of Object.entries(day.categories) as [
      Category,
      number,
    ][]) {
      weekCategories[cat] += sec;
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold text-text">
        Weekly Dashboard
      </h1>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Clock className="h-4 w-4 text-primary" />
          </div>
          <p className="font-heading text-xl font-bold text-text">
            {formatTime(totalWeekSeconds)}
          </p>
          <p className="text-xs text-text-secondary">Total this week</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
            <TrendingUp className="h-4 w-4 text-accent" />
          </div>
          <p className="font-heading text-xl font-bold text-text">
            {formatTime(avgDailySeconds)}
          </p>
          <p className="text-xs text-text-secondary">Daily average</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10">
            <Eye className="h-4 w-4 text-secondary" />
          </div>
          <p className="font-heading text-xl font-bold text-text">
            {totalBreaksTaken}/{totalBreaksSuggested}
          </p>
          <p className="text-xs text-text-secondary">Breaks taken</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-success/10">
            <Shield className="h-4 w-4 text-success" />
          </div>
          <p className="font-heading text-xl font-bold text-text">
            {totalFocusSessions}
          </p>
          <p className="text-xs text-text-secondary">Focus sessions</p>
        </div>
      </div>

      {/* Daily bar chart */}
      <div className="rounded-xl border border-border bg-surface p-6">
        <h2 className="mb-4 font-heading text-sm font-semibold text-text">
          Screen Time This Week
        </h2>
        <div className="flex items-end gap-3" style={{ height: "160px" }}>
          {weekData.map((day) => {
            const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
            const date = new Date(day.date + "T00:00:00");
            const dayName = dayNames[date.getDay()] ?? "";
            const heightPct =
              maxDailySeconds > 0
                ? (day.totalSeconds / maxDailySeconds) * 100
                : 0;
            const isToday =
              day.date === new Date().toLocaleDateString("en-CA");

            return (
              <div key={day.date} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[10px] text-text-muted">
                  {day.totalSeconds > 0 ? formatTime(day.totalSeconds) : ""}
                </span>
                <div className="relative w-full" style={{ height: "120px" }}>
                  <div
                    className="absolute bottom-0 w-full rounded-t-md transition-all duration-500"
                    style={{
                      height: `${Math.max(heightPct, 2)}%`,
                      backgroundColor: isToday
                        ? "var(--color-primary)"
                        : "var(--color-primary)",
                      opacity: isToday ? 1 : 0.4,
                    }}
                  />
                </div>
                <span className="text-[10px] font-medium text-text-secondary">
                  {dayName}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category breakdown */}
      <div className="rounded-xl border border-border bg-surface p-6">
        <h2 className="mb-4 font-heading text-sm font-semibold text-text">
          Time by Category
        </h2>
        <div className="space-y-3">
          {(
            Object.entries(weekCategories) as [Category, number][]
          )
            .filter(([, sec]) => sec > 0)
            .sort(([, a], [, b]) => b - a)
            .map(([category, seconds]) => {
              const pct =
                totalWeekSeconds > 0
                  ? (seconds / totalWeekSeconds) * 100
                  : 0;
              return (
                <div key={category} className="flex items-center gap-3">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor: CATEGORY_COLORS[category],
                    }}
                  />
                  <span className="w-24 text-sm text-text">
                    {CATEGORY_LABELS[category]}
                  </span>
                  <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-border">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: CATEGORY_COLORS[category],
                      }}
                    />
                  </div>
                  <span className="w-16 text-right font-mono text-xs text-text-secondary">
                    {formatTime(seconds)}
                  </span>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
