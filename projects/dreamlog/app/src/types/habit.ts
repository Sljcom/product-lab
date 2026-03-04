export type HabitType = "toggle" | "counter" | "slider" | "time";

export interface Habit {
  id: string;
  name: string;
  icon: string;
  type: HabitType;
  min?: number;
  max?: number;
  unit?: string;
  isDefault: boolean;
  sortOrder: number;
  createdAt: string;
}

export type HabitInput = Omit<Habit, "id" | "createdAt">;
