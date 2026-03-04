import { Check } from "lucide-react";
import clsx from "clsx";
import { SUGGESTED_HABITS } from "@/lib/constants";

interface HabitSuggestion {
  name: string;
  emoji: string;
  color: string;
}

interface HabitSuggestionsProps {
  onSelect: (habits: HabitSuggestion[]) => void;
  selectedHabits: HabitSuggestion[];
}

function HabitSuggestions({ onSelect, selectedHabits }: HabitSuggestionsProps) {
  function toggleHabit(suggestion: HabitSuggestion) {
    const isSelected = selectedHabits.some((h) => h.name === suggestion.name);
    if (isSelected) {
      onSelect(selectedHabits.filter((h) => h.name !== suggestion.name));
    } else {
      onSelect([...selectedHabits, suggestion]);
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
        Tap to select (you can add more later):
      </p>
      <div className="space-y-2">
        {SUGGESTED_HABITS.map((suggestion) => {
          const isSelected = selectedHabits.some((h) => h.name === suggestion.name);
          return (
            <button
              key={suggestion.name}
              type="button"
              onClick={() => toggleHabit({ name: suggestion.name, emoji: suggestion.emoji, color: suggestion.color })}
              className={clsx(
                "w-full flex items-center gap-3 rounded-xl p-3 transition-all text-left",
                isSelected
                  ? "bg-green-50 dark:bg-green-900/20 border-2 border-green-300 dark:border-green-700"
                  : "bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 hover:border-gray-200",
              )}
            >
              <span className="text-2xl">{suggestion.emoji}</span>
              <span className="flex-1 font-medium text-gray-900 dark:text-white">
                {suggestion.name}
              </span>
              {isSelected && (
                <div className="size-6 rounded-full bg-green-500 flex items-center justify-center">
                  <Check className="size-4 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default HabitSuggestions;
