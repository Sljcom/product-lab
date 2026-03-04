import type { HabitSchedule } from "@/types/habit";
import { getDayOfWeek, getWeekNumber } from "./dates";

export function isHabitScheduledOnDate(
  schedule: HabitSchedule,
  date: string,
): boolean {
  switch (schedule.type) {
    case "daily":
      return true;
    case "specific_days": {
      const dayOfWeek = getDayOfWeek(date);
      return schedule.days?.includes(dayOfWeek) ?? false;
    }
    case "x_per_week":
      return true;
    default:
      return false;
  }
}

export function getWeeklyCompletions(
  completedDates: string[],
  date: string,
): number {
  const targetWeek = getWeekNumber(date);
  const targetYear = new Date(date).getFullYear();
  return completedDates.filter((d) => {
    const week = getWeekNumber(d);
    const year = new Date(d).getFullYear();
    return week === targetWeek && year === targetYear;
  }).length;
}

export function getScheduledDaysInRange(
  schedule: HabitSchedule,
  dates: string[],
): number {
  switch (schedule.type) {
    case "daily":
      return dates.length;
    case "specific_days":
      return dates.filter((d) => {
        const dayOfWeek = getDayOfWeek(d);
        return schedule.days?.includes(dayOfWeek) ?? false;
      }).length;
    case "x_per_week": {
      const timesPerWeek = schedule.timesPerWeek ?? 1;
      const weeks = new Set(dates.map((d) => `${new Date(d).getFullYear()}-${getWeekNumber(d)}`));
      return weeks.size * timesPerWeek;
    }
    default:
      return 0;
  }
}

export const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

/** Check if a habit is scheduled for a given Date object */
export function isHabitScheduledForDate(
  schedule: HabitSchedule,
  date: Date,
): boolean {
  const dateStr = date.toISOString().slice(0, 10);
  return isHabitScheduledOnDate(schedule, dateStr);
}

/** Get a human-readable label for a habit schedule */
export function getScheduleLabel(schedule: HabitSchedule): string {
  switch (schedule.type) {
    case "daily":
      return "Every day";
    case "specific_days":
      return (schedule.days ?? []).map((d) => DAY_LABELS[d]).join(", ");
    case "x_per_week":
      return `${schedule.timesPerWeek ?? 1}x per week`;
    default:
      return "";
  }
}
