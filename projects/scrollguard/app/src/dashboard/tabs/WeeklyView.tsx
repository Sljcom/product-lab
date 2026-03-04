import { useState, useEffect } from "react";
import { getWeekDates, getWeekLabel, getDayName } from "@/lib/date-utils";
import { formatMinutes } from "@/lib/time-format";
import { CATEGORY_CONFIG, CATEGORIES } from "@/types";
import type { ContentCategory, DailySummary } from "@/types";
import { createEmptyDailySummary } from "@/types";
import { dailyKey } from "@/lib/storage-keys";

function WeeklyView() {
  const weekDates = getWeekDates();
  const [summaries, setSummaries] = useState<DailySummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const keys = weekDates.map(dailyKey);
    chrome.storage.local.get(keys).then((result) => {
      const data = weekDates.map((date) => {
        const key = dailyKey(date);
        return (result[key] as DailySummary | undefined) ??
          createEmptyDailySummary(date);
      });
      setSummaries(data);
      setLoading(false);
    });
  }, [weekDates.join(",")]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-sm text-gray-400">Loading...</p>
      </div>
    );
  }

  // Aggregate weekly data
  const weeklyTotals: Record<ContentCategory, number> = {} as Record<
    ContentCategory,
    number
  >;
  let weeklyTotal = 0;

  for (const cat of CATEGORIES) {
    weeklyTotals[cat] = 0;
  }
  for (const day of summaries) {
    for (const cat of CATEGORIES) {
      weeklyTotals[cat] += day.categories[cat] ?? 0;
    }
    weeklyTotal += day.totalMinutes;
  }

  const sortedCategories = [...CATEGORIES]
    .filter((cat) => weeklyTotals[cat] > 0)
    .sort((a, b) => weeklyTotals[b] - weeklyTotals[a]);

  // Find the max daily total for scaling bars
  const maxDayTotal = Math.max(...summaries.map((s) => s.totalMinutes), 1);

  return (
    <div className="space-y-6">
      {/* Week Label */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
          {getWeekLabel(weekDates)}
        </p>
        <p className="mt-1 text-3xl font-bold text-gray-900">
          {formatMinutes(weeklyTotal)}
        </p>
        <p className="mt-1 text-sm text-gray-500">total this week</p>
      </div>

      {/* Daily Stacked Bar Chart */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-sm font-semibold text-gray-900">
          Daily Breakdown
        </h2>
        <div className="flex items-end gap-2" style={{ height: "200px" }}>
          {summaries.map((day) => {
            const barHeight =
              maxDayTotal > 0
                ? (day.totalMinutes / maxDayTotal) * 100
                : 0;

            return (
              <div
                key={day.date}
                className="flex flex-1 flex-col items-center gap-1"
              >
                <span className="text-xs text-gray-500">
                  {day.totalMinutes > 0 ? formatMinutes(day.totalMinutes) : ""}
                </span>
                <div
                  className="w-full overflow-hidden rounded-t-md"
                  style={{ height: `${barHeight}%`, minHeight: day.totalMinutes > 0 ? "4px" : "0" }}
                >
                  {CATEGORIES.filter((cat) => (day.categories[cat] ?? 0) > 0).map(
                    (cat) => {
                      const catPct =
                        day.totalMinutes > 0
                          ? ((day.categories[cat] ?? 0) / day.totalMinutes) * 100
                          : 0;
                      return (
                        <div
                          key={cat}
                          style={{
                            height: `${catPct}%`,
                            backgroundColor: CATEGORY_CONFIG[cat].color,
                            minHeight: catPct > 0 ? "2px" : "0",
                          }}
                        />
                      );
                    },
                  )}
                </div>
                <span className="text-xs font-medium text-gray-600">
                  {getDayName(day.date)}
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-3">
          {sortedCategories.map((cat) => (
            <div key={cat} className="flex items-center gap-1.5">
              <div
                className="size-2.5 rounded-full"
                style={{ backgroundColor: CATEGORY_CONFIG[cat].color }}
              />
              <span className="text-xs text-gray-500">
                {CATEGORY_CONFIG[cat].label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Category Totals */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-sm font-semibold text-gray-900">
          Category Totals
        </h2>
        {sortedCategories.length === 0 ? (
          <p className="py-4 text-center text-sm text-gray-400">
            No data this week yet
          </p>
        ) : (
          <div className="space-y-3">
            {sortedCategories.map((cat) => {
              const minutes = weeklyTotals[cat];
              const config = CATEGORY_CONFIG[cat];
              const pct =
                weeklyTotal > 0 ? (minutes / weeklyTotal) * 100 : 0;
              const dailyAvg = minutes / 7;

              return (
                <div key={cat}>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span>{config.icon}</span>
                      <span className="font-medium text-gray-700">
                        {config.label}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-gray-900">
                        {formatMinutes(minutes)}
                      </span>
                      <span className="ml-2 text-xs text-gray-400">
                        ({Math.round(pct)}%)
                      </span>
                    </div>
                  </div>
                  <div className="mt-0.5 text-xs text-gray-400">
                    ~{formatMinutes(dailyAvg)}/day avg
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(pct, 100)}%`,
                        backgroundColor: config.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default WeeklyView;
