import type { Habit, HabitEntry, GraceDay } from "@/types/habit";
import type { GrowthStage } from "@/types/garden";
import { getLast30Days } from "./dates";
import { getScheduledDaysInRange } from "./schedule";

export function calculateHabitConsistency(
  habit: Habit,
  entries: HabitEntry[],
  graceDays: GraceDay[],
): number {
  const last30 = getLast30Days();
  const graceDateSet = new Set(graceDays.map((g) => g.date));
  const activeDays = last30.filter((d) => !graceDateSet.has(d));
  const habitCreated = habit.createdAt.slice(0, 10);
  const relevantDays = activeDays.filter((d) => d >= habitCreated);

  if (relevantDays.length === 0) return 100;

  const scheduledCount = getScheduledDaysInRange(habit.schedule, relevantDays);
  if (scheduledCount === 0) return 100;

  const completedEntries = entries.filter(
    (e) => e.habitId === habit.id && e.completed && relevantDays.includes(e.date),
  );

  const score = Math.round((completedEntries.length / scheduledCount) * 100);
  return Math.min(100, Math.max(0, score));
}

export function calculateOverallConsistency(
  habits: Habit[],
  entries: HabitEntry[],
  graceDays: GraceDay[],
): number {
  const activeHabits = habits.filter((h) => !h.archivedAt);
  if (activeHabits.length === 0) return 0;
  const scores = activeHabits.map((h) => calculateHabitConsistency(h, entries, graceDays));
  const total = scores.reduce((sum, s) => sum + s, 0);
  return Math.round(total / scores.length);
}

export function scoreToGrowthStage(score: number): GrowthStage {
  if (score <= 20) return "seed";
  if (score <= 40) return "sprout";
  if (score <= 60) return "sapling";
  if (score <= 80) return "growing";
  return "blooming";
}

/** Alias for calculateHabitConsistency — used by page components */
export const calculateConsistencyScore = calculateHabitConsistency;

/** Alias for scoreToGrowthStage — used by page components */
export const getGrowthStage = scoreToGrowthStage;

export function getEncouragementLevel(score: number): "zero" | "low" | "medium" | "high" {
  if (score === 0) return "zero";
  if (score < 40) return "low";
  if (score < 70) return "medium";
  return "high";
}
