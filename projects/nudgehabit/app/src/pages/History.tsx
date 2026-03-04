import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Moon } from "lucide-react";
import clsx from "clsx";
import { useHabitStore } from "@/stores/habitStore";
import { formatDate } from "@/lib/dates";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, addMonths, subMonths, isToday } from "date-fns";

function History() {
  const { habits, entries, graceDays } = useHabitStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const daysInMonth = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const firstDayOffset = useMemo(
    () => startOfMonth(currentMonth).getDay(),
    [currentMonth],
  );

  const entriesByDate = useMemo(() => {
    const map = new Map<string, { completed: number; total: number }>();
    const activeHabits = habits.filter((h) => !h.archivedAt);
    daysInMonth.forEach((day) => {
      const dateStr = formatDate(day);
      const dayEntries = entries.filter((e) => e.date === dateStr && e.completed);
      map.set(dateStr, { completed: dayEntries.length, total: activeHabits.length });
    });
    return map;
  }, [habits, entries, daysInMonth]);

  const graceDateSet = useMemo(
    () => new Set(graceDays.map((g) => g.date)),
    [graceDays],
  );

  const selectedEntries = useMemo(() => {
    if (!selectedDate) return [];
    return habits
      .filter((h) => !h.archivedAt)
      .map((h) => {
        const entry = entries.find((e) => e.habitId === h.id && e.date === selectedDate && e.completed);
        return { habit: h, completed: !!entry };
      });
  }, [selectedDate, habits, entries]);

  return (
    <div className="px-4 py-6 space-y-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">History</h1>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Previous month"
          >
            <ChevronLeft className="size-5 text-gray-600 dark:text-gray-400" />
          </button>
          <h2 className="font-semibold text-gray-900 dark:text-white">
            {format(currentMonth, "MMMM yyyy")}
          </h2>
          <button
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Next month"
          >
            <ChevronRight className="size-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <div key={`${d}-${i}`} className="text-xs font-medium text-gray-400 py-1">{d}</div>
          ))}

          {Array.from({ length: firstDayOffset }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {daysInMonth.map((day) => {
            const dateStr = formatDate(day);
            const data = entriesByDate.get(dateStr);
            const isGrace = graceDateSet.has(dateStr);
            const isSelected = selectedDate === dateStr;
            const completionRatio = data && data.total > 0 ? data.completed / data.total : 0;

            return (
              <button
                key={dateStr}
                onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                className={clsx(
                  "relative aspect-square flex items-center justify-center rounded-lg text-sm transition-all",
                  isSelected && "ring-2 ring-green-500",
                  isToday(day) && "font-bold",
                  isGrace && "bg-indigo-50 dark:bg-indigo-900/20",
                  !isGrace && completionRatio === 1 && "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
                  !isGrace && completionRatio > 0 && completionRatio < 1 && "bg-green-50 dark:bg-green-900/10",
                  !isGrace && completionRatio === 0 && "hover:bg-gray-50 dark:hover:bg-gray-700",
                )}
              >
                {day.getDate()}
                {isGrace && (
                  <Moon className="absolute top-0.5 right-0.5 size-2.5 text-indigo-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selectedDate && selectedEntries.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 space-y-2">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {formatDate(selectedDate) === formatDate(new Date()) ? "Today" : format(new Date(selectedDate + "T00:00:00"), "EEEE, MMM d")}
          </h3>
          {selectedEntries.map(({ habit, completed }) => (
            <div key={habit.id} className="flex items-center gap-3 py-1">
              <span className="text-lg">{habit.emoji}</span>
              <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">{habit.name}</span>
              <span className={clsx("text-xs font-medium", completed ? "text-green-600" : "text-gray-400")}>
                {completed ? "Done" : "Missed"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;
