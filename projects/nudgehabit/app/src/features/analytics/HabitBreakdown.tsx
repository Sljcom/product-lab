import { useMemo } from "react";
import { useHabitStore } from "@/stores/habitStore";
import { calculateHabitConsistency, scoreToGrowthStage } from "@/lib/consistency";
import { GROWTH_VISUALS } from "@/features/garden/plants";

function HabitBreakdown() {
  const { habits, entries, graceDays } = useHabitStore();

  const breakdown = useMemo(() => {
    return habits
      .filter((h) => !h.archivedAt)
      .map((habit) => {
        const score = calculateHabitConsistency(habit, entries, graceDays);
        const stage = scoreToGrowthStage(score);
        return { habit, score, stage };
      })
      .sort((a, b) => b.score - a.score);
  }, [habits, entries, graceDays]);

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        Habit Breakdown
      </h3>
      <div className="space-y-2">
        {breakdown.map(({ habit, score, stage }) => (
          <div
            key={habit.id}
            className="flex items-center gap-3 rounded-xl bg-white dark:bg-gray-800 p-3 border border-gray-100 dark:border-gray-700"
          >
            <span className="text-xl">{habit.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {habit.name}
              </p>
              <div className="mt-1 h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-green-500 transition-all duration-500"
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="text-sm">{GROWTH_VISUALS[stage].emoji}</span>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {score}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HabitBreakdown;
