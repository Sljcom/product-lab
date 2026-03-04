import type { SleepLog } from "@/types/sleep-log";
import type { Habit } from "@/types/habit";
import type { WeeklySummary } from "@/types/insight";
import { getWeekRange } from "@/lib/utils/dates";
import { computeHabitCorrelations } from "@/lib/analysis/correlation";

/**
 * Compute a weekly summary of sleep statistics.
 *
 * Filters logs to the Monday-Sunday week containing `weekDate` (defaults
 * to the current date), then computes:
 *
 * - Average sleep quality and restedness for that week
 * - Best and worst nights (by sleep quality)
 * - Current streak of consecutive days with log entries (counted backwards
 *   from today across all logs, not just the target week)
 * - Top positive and negative habit correlations (using all logs for
 *   statistical power, but surfaced in the weekly context)
 */
export function computeWeeklySummary(
  logs: SleepLog[],
  habits: Habit[],
  weekDate?: Date
): WeeklySummary {
  const targetDate = weekDate ?? new Date();
  const { start, end } = getWeekRange(targetDate);

  // Filter logs that fall within the target week (inclusive bounds)
  const weekLogs = logs.filter((l) => l.date >= start && l.date <= end);

  // --- Averages ---
  const qualities = weekLogs.map((l) => l.sleepQuality);
  const restednessValues = weekLogs.map((l) => l.restedness);

  const averageQuality =
    qualities.length > 0
      ? qualities.reduce((sum, q) => sum + q, 0) / qualities.length
      : 0;

  const averageRestedness =
    restednessValues.length > 0
      ? restednessValues.reduce((sum, r) => sum + r, 0) /
        restednessValues.length
      : 0;

  // --- Best and worst nights ---
  let bestNight: { date: string; quality: number } | null = null;
  let worstNight: { date: string; quality: number } | null = null;

  for (const log of weekLogs) {
    if (bestNight === null || log.sleepQuality > bestNight.quality) {
      bestNight = { date: log.date, quality: log.sleepQuality };
    }
    if (worstNight === null || log.sleepQuality < worstNight.quality) {
      worstNight = { date: log.date, quality: log.sleepQuality };
    }
  }

  // --- Streak calculation ---
  // Build a Set of all dates that have log entries for O(1) lookups
  const logDateSet = new Set(logs.map((l) => l.date));
  let streakDays = 0;
  const today = new Date();

  for (let i = 0; i < logs.length + 1; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);

    // Format as yyyy-MM-dd, being careful about timezone
    const year = checkDate.getFullYear();
    const month = String(checkDate.getMonth() + 1).padStart(2, "0");
    const day = String(checkDate.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${day}`;

    if (logDateSet.has(dateStr)) {
      streakDays++;
    } else {
      break;
    }
  }

  // --- Top habits ---
  // Use all logs (not just this week) for statistical reliability
  const correlations = computeHabitCorrelations(logs, habits);

  const topPositiveHabit =
    correlations.find((c) => c.direction === "positive")?.habitName ?? null;
  const topNegativeHabit =
    correlations.find((c) => c.direction === "negative")?.habitName ?? null;

  return {
    weekStart: start,
    weekEnd: end,
    averageQuality: Math.round(averageQuality * 10) / 10,
    averageRestedness: Math.round(averageRestedness * 10) / 10,
    totalLogs: weekLogs.length,
    bestNight,
    worstNight,
    streakDays,
    topPositiveHabit,
    topNegativeHabit,
  };
}
