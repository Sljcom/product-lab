export interface HabitSchedule {
  type: "daily" | "specific_days" | "x_per_week";
  days?: number[]; // 0=Sun, 1=Mon, ..., 6=Sat (for specific_days)
  timesPerWeek?: number; // for x_per_week
}

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  color: string;
  schedule: HabitSchedule;
  createdAt: string; // ISO date
  archivedAt?: string; // ISO date (soft delete)
  order: number;
}

export interface HabitEntry {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  completedAt?: string; // ISO timestamp
}

export interface GraceDay {
  id: string;
  date: string; // YYYY-MM-DD
  createdAt: string;
}

export interface MoodEntry {
  id: string;
  date: string; // YYYY-MM-DD
  rating: 1 | 2 | 3 | 4 | 5;
  createdAt: string;
}
