import clsx from "clsx";
import type { HabitSchedule } from "@/types/habit";
import { DAY_LABELS } from "@/lib/schedule";

interface SchedulePickerProps {
  schedule: HabitSchedule;
  onChange: (schedule: HabitSchedule) => void;
}

function SchedulePicker({ schedule, onChange }: SchedulePickerProps) {
  const scheduleTypes = [
    { value: "daily" as const, label: "Every day" },
    { value: "specific_days" as const, label: "Specific days" },
    { value: "x_per_week" as const, label: "X per week" },
  ];

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        Schedule
      </label>

      <div className="flex gap-2">
        {scheduleTypes.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              if (value === "daily") onChange({ type: "daily" });
              else if (value === "specific_days") onChange({ type: "specific_days", days: [1, 3, 5] });
              else onChange({ type: "x_per_week", timesPerWeek: 3 });
            }}
            className={clsx(
              "flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all",
              schedule.type === value
                ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-2 border-green-300 dark:border-green-700"
                : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-2 border-transparent hover:border-gray-200",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {schedule.type === "specific_days" && (
        <div className="flex gap-1.5 justify-center">
          {DAY_LABELS.map((day, index) => (
            <button
              key={day}
              type="button"
              onClick={() => {
                const days = schedule.days ?? [];
                const newDays = days.includes(index)
                  ? days.filter((d) => d !== index)
                  : [...days, index].sort();
                onChange({ type: "specific_days", days: newDays });
              }}
              className={clsx(
                "size-10 rounded-full text-xs font-semibold transition-all",
                schedule.days?.includes(index)
                  ? "bg-green-500 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200",
              )}
            >
              {day.slice(0, 2)}
            </button>
          ))}
        </div>
      )}

      {schedule.type === "x_per_week" && (
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={1}
            max={7}
            value={schedule.timesPerWeek ?? 3}
            onChange={(e) =>
              onChange({ type: "x_per_week", timesPerWeek: Number(e.target.value) })
            }
            className="flex-1 accent-green-500"
          />
          <span className="text-sm font-semibold text-gray-900 dark:text-white min-w-[4rem] text-center">
            {schedule.timesPerWeek ?? 3}x / week
          </span>
        </div>
      )}
    </div>
  );
}

export default SchedulePicker;
