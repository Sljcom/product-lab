export interface Correlation {
  habitId: string;
  habitName: string;
  habitIcon: string;
  coefficient: number;
  confidence: number;
  direction: "positive" | "negative";
  description: string;
}

export interface Insight {
  id: string;
  type: "correlation" | "recommendation" | "trend";
  title: string;
  description: string;
  correlation?: Correlation;
  generatedAt: string;
}

export interface WeeklySummary {
  weekStart: string;
  weekEnd: string;
  averageQuality: number;
  averageRestedness: number;
  totalLogs: number;
  bestNight: { date: string; quality: number } | null;
  worstNight: { date: string; quality: number } | null;
  streakDays: number;
  topPositiveHabit: string | null;
  topNegativeHabit: string | null;
}

export interface SleepScore {
  overall: number;
  qualityComponent: number;
  durationComponent: number;
  consistencyComponent: number;
}
