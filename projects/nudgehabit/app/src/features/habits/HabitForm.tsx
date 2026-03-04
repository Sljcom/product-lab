import { useState } from "react";
import Button from "@/components/Button";
import SchedulePicker from "./SchedulePicker";
import EmojiPicker from "./EmojiPicker";
import type { Habit, HabitSchedule } from "@/types/habit";
import { HABIT_COLORS } from "@/lib/constants";
import clsx from "clsx";

interface HabitFormProps {
  initialHabit?: Habit;
  onSubmit: (data: { name: string; emoji: string; color: string; schedule: HabitSchedule }) => void;
  onCancel: () => void;
}

function HabitForm({ initialHabit, onSubmit, onCancel }: HabitFormProps) {
  const [name, setName] = useState(initialHabit?.name ?? "");
  const [emoji, setEmoji] = useState(initialHabit?.emoji ?? "\u{2705}");
  const [color, setColor] = useState(initialHabit?.color ?? HABIT_COLORS[0]);
  const [schedule, setSchedule] = useState<HabitSchedule>(
    initialHabit?.schedule ?? { type: "daily" },
  );
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), emoji, color, schedule });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Habit name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Drink water"
          maxLength={50}
          className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-gray-900 dark:text-white placeholder-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none"
          autoFocus
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Icon
        </label>
        <button
          type="button"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className="text-3xl p-2 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          {emoji}
        </button>
        {showEmojiPicker && (
          <EmojiPicker
            onSelect={(e) => {
              setEmoji(e);
              setShowEmojiPicker(false);
            }}
          />
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Color
        </label>
        <div className="flex flex-wrap gap-2">
          {HABIT_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={clsx(
                "size-8 rounded-full transition-all",
                color === c ? "ring-2 ring-offset-2 ring-gray-900 dark:ring-white scale-110" : "hover:scale-105",
              )}
              style={{ backgroundColor: c }}
              aria-label={`Select color ${c}`}
            />
          ))}
        </div>
      </div>

      <SchedulePicker schedule={schedule} onChange={setSchedule} />

      <div className="flex gap-3 pt-2">
        <Button variant="secondary" onClick={onCancel} fullWidth>
          Cancel
        </Button>
        <Button type="submit" disabled={!name.trim()} fullWidth>
          {initialHabit ? "Update" : "Add Habit"}
        </Button>
      </div>
    </form>
  );
}

export default HabitForm;
