import { useMemo } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import HabitCard from "@/components/HabitCard";
import EmptyState from "@/components/EmptyState";
import Button from "@/components/Button";
import { useHabitStore } from "@/stores/habitStore";
import { today } from "@/lib/dates";
import { isHabitScheduledOnDate } from "@/lib/schedule";
import { calculateHabitConsistency } from "@/lib/consistency";

interface HabitListProps {
  onAddHabit: () => void;
}

function HabitList({ onAddHabit }: HabitListProps) {
  const { habits, entries, graceDays, toggleEntry } = useHabitStore();
  const todayStr = today();

  const activeHabits = useMemo(
    () => habits.filter((h) => !h.archivedAt),
    [habits],
  );

  const scheduledToday = useMemo(
    () => activeHabits.filter((h) => isHabitScheduledOnDate(h.schedule, todayStr)),
    [activeHabits, todayStr],
  );

  const completedToday = useMemo(
    () => new Set(
      entries
        .filter((e) => e.date === todayStr && e.completed)
        .map((e) => e.habitId),
    ),
    [entries, todayStr],
  );

  if (activeHabits.length === 0) {
    return (
      <EmptyState
        emoji={"\u{1F331}"}
        title="No habits yet"
        description="Add your first habit to start growing your garden."
        action={<Button onClick={onAddHabit}>Add a Habit</Button>}
      />
    );
  }

  const completedCount = scheduledToday.filter((h) => completedToday.has(h.id)).length;
  const allDone = scheduledToday.length > 0 && completedCount === scheduledToday.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {completedCount}/{scheduledToday.length} completed today
        </p>
        <button
          onClick={onAddHabit}
          className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400 font-medium hover:text-green-700"
        >
          <Plus className="size-4" />
          Add
        </button>
      </div>

      <AnimatePresence mode="popLayout">
        {scheduledToday.map((habit) => (
          <motion.div
            key={habit.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <HabitCard
              habit={habit}
              completed={completedToday.has(habit.id)}
              onToggle={() => toggleEntry(habit.id, todayStr)}
              consistencyScore={calculateHabitConsistency(habit, entries, graceDays)}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {allDone && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-6"
        >
          <p className="text-2xl mb-1">{"\u{1F331}"}</p>
          <p className="text-green-600 dark:text-green-400 font-semibold">
            Great day! All habits complete!
          </p>
        </motion.div>
      )}
    </div>
  );
}

export default HabitList;
