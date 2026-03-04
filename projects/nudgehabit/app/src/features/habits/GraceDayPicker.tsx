import { useState } from "react";
import { Moon, X } from "lucide-react";
import Button from "@/components/Button";
import { useHabitStore } from "@/stores/habitStore";
import { today, daysAgo, formatDisplay } from "@/lib/dates";
import { GRACE_DAY_LIMIT, GRACE_DAY_RETROACTIVE_DAYS } from "@/lib/constants";

function GraceDayPicker() {
  const { graceDays, addGraceDay, removeGraceDay, getGraceDayCount30 } = useHabitStore();
  const [showPicker, setShowPicker] = useState(false);
  const usedCount = getGraceDayCount30();
  const remaining = GRACE_DAY_LIMIT - usedCount;

  const eligibleDays: string[] = [];
  const todayStr = today();
  for (let i = 0; i <= GRACE_DAY_RETROACTIVE_DAYS; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    if (!graceDays.find((g) => g.date === dateStr)) {
      eligibleDays.push(dateStr);
    }
  }

  async function handleAdd(date: string) {
    await addGraceDay(date);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Moon className="size-4 text-indigo-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Grace Days
          </span>
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {remaining} remaining this month
        </span>
      </div>

      {!showPicker ? (
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowPicker(true)}
          disabled={remaining <= 0}
        >
          Mark a Grace Day
        </Button>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Select a day to mark as a grace day (today or up to {GRACE_DAY_RETROACTIVE_DAYS} days back):
          </p>
          <div className="flex flex-wrap gap-2">
            {eligibleDays.map((date) => (
              <button
                key={date}
                onClick={() => handleAdd(date)}
                disabled={remaining <= 0}
                className="rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1.5 text-sm text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors disabled:opacity-50"
              >
                {date === todayStr ? "Today" : daysAgo(date) === 1 ? "Yesterday" : formatDisplay(date)}
              </button>
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setShowPicker(false)}>
            Cancel
          </Button>
        </div>
      )}

      {graceDays.length > 0 && (
        <div className="space-y-1">
          {graceDays
            .filter((g) => daysAgo(g.date) <= 30)
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((g) => (
              <div
                key={g.id}
                className="flex items-center justify-between rounded-lg bg-gray-50 dark:bg-gray-800 px-3 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <Moon className="size-3 text-indigo-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {formatDisplay(g.date)}
                  </span>
                </div>
                <button
                  onClick={() => removeGraceDay(g.id)}
                  className="text-gray-400 hover:text-red-500 p-1"
                  aria-label="Remove grace day"
                >
                  <X className="size-3" />
                </button>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default GraceDayPicker;
