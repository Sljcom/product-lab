import type { Habit } from "@/types/habit";
import type { HabitEntry } from "@/types/sleep-log";
import { HabitCard } from "./HabitCard";
import { cn } from "@/lib/utils/cn";

interface HabitGridProps {
  habits: Habit[];
  values: HabitEntry[];
  onValueChange: (habitId: string, value: number | boolean) => void;
  className?: string;
}

export function HabitGrid({
  habits,
  values,
  onValueChange,
  className,
}: HabitGridProps) {
  function getEntryValue(
    habitId: string,
    habit: Habit
  ): number | boolean | undefined {
    const entry = values.find((e) => e.habitId === habitId);
    if (entry) return entry.value;
    if (habit.type === "toggle") return false;
    return undefined;
  }

  if (habits.length === 0) {
    return null;
  }

  return (
    <div className={cn("grid grid-cols-2 gap-3 md:grid-cols-3", className)}>
      {habits
        .slice()
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            value={getEntryValue(habit.id, habit)}
            onChange={(value) => onValueChange(habit.id, value)}
          />
        ))}
    </div>
  );
}
