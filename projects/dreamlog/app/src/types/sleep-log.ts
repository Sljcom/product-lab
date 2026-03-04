export interface HabitEntry {
  habitId: string;
  value: number | boolean;
}

export interface SleepLog {
  id: string;
  date: string;
  sleepQuality: number;
  bedtime: string;
  wakeTime: string;
  wakeUps: number;
  restedness: number;
  habits: HabitEntry[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type SleepLogInput = Omit<SleepLog, "id" | "createdAt" | "updatedAt">;
