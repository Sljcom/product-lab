import { getDB } from "./index";
import type { Habit, HabitInput } from "@/types/habit";
import { generateId } from "@/lib/utils/dates";

export const DEFAULT_HABITS: HabitInput[] = [
  { name: "Caffeine", icon: "Coffee", type: "counter", min: 0, max: 10, unit: "cups", isDefault: true, sortOrder: 0 },
  { name: "Exercise", icon: "Dumbbell", type: "toggle", isDefault: true, sortOrder: 1 },
  { name: "Alcohol", icon: "Wine", type: "counter", min: 0, max: 10, unit: "drinks", isDefault: true, sortOrder: 2 },
  { name: "Screen Time", icon: "Monitor", type: "slider", min: 0, max: 5, unit: "hours", isDefault: true, sortOrder: 3 },
  { name: "Stress", icon: "Brain", type: "slider", min: 1, max: 10, isDefault: true, sortOrder: 4 },
  { name: "Late Meal", icon: "UtensilsCrossed", type: "toggle", isDefault: true, sortOrder: 5 },
];

export async function getAllHabits(): Promise<Habit[]> {
  const db = await getDB();
  return db.getAllFromIndex("habits", "by-sort");
}

export async function initDefaultHabits(): Promise<Habit[]> {
  const db = await getDB();
  const existing = await db.count("habits");
  if (existing > 0) return getAllHabits();

  const now = new Date().toISOString();
  const habits: Habit[] = DEFAULT_HABITS.map((h) => ({
    ...h,
    id: generateId(),
    createdAt: now,
  }));

  const tx = db.transaction("habits", "readwrite");
  for (const habit of habits) {
    await tx.store.put(habit);
  }
  await tx.done;
  return habits;
}

export async function addHabit(input: HabitInput): Promise<Habit> {
  const db = await getDB();
  const habit: Habit = {
    ...input,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  await db.put("habits", habit);
  return habit;
}

export async function updateHabit(
  id: string,
  input: Partial<HabitInput>
): Promise<Habit | undefined> {
  const db = await getDB();
  const existing = await db.get("habits", id);
  if (!existing) return undefined;
  const updated: Habit = { ...existing, ...input };
  await db.put("habits", updated);
  return updated;
}

export async function deleteHabit(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("habits", id);
}

export async function deleteAllHabits(): Promise<void> {
  const db = await getDB();
  await db.clear("habits");
}
