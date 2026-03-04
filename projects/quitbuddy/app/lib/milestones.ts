import type { Milestone } from '@/types/habit.types';
import { MILESTONE_THRESHOLDS } from '@/types/habit.types';

export function getNextMilestone(currentStreakDays: number): {
  days: number;
  name: string;
  progress: number;
} | null {
  const next = MILESTONE_THRESHOLDS.find((m) => m.days > currentStreakDays);
  if (!next) return null;

  const prev = MILESTONE_THRESHOLDS.filter(
    (m) => m.days <= currentStreakDays
  ).pop();
  const prevDays = prev?.days ?? 0;
  const progress =
    ((currentStreakDays - prevDays) / (next.days - prevDays)) * 100;

  return { days: next.days, name: next.name, progress: Math.min(100, progress) };
}

export function checkNewMilestones(
  currentStreakDays: number,
  awardedMilestones: Milestone[]
): { days: number; name: string }[] {
  const awardedDays = new Set(awardedMilestones.map((m) => m.days_count));
  return MILESTONE_THRESHOLDS.filter(
    (m) => m.days <= currentStreakDays && !awardedDays.has(m.days)
  );
}
