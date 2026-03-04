import clsx from "clsx";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Habit } from "@/types/habit";

interface HabitCardProps {
  habit: Habit;
  completed: boolean;
  onToggle: () => void;
  consistencyScore?: number;
}

function HabitCard({ habit, completed, onToggle, consistencyScore }: HabitCardProps) {
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.97 }}
      className={clsx(
        "w-full flex items-center gap-4 rounded-2xl p-4 transition-all duration-200 text-left",
        completed
          ? "bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800"
          : "bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600",
      )}
    >
      <div
        className="text-3xl flex-shrink-0 select-none"
        role="img"
        aria-label={habit.name}
      >
        {habit.emoji}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={clsx(
            "font-medium truncate",
            completed
              ? "text-green-700 dark:text-green-300"
              : "text-gray-900 dark:text-white",
          )}
        >
          {habit.name}
        </p>
        {consistencyScore !== undefined && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {consistencyScore}% consistency
          </p>
        )}
      </div>

      <div
        className={clsx(
          "flex-shrink-0 size-8 rounded-full flex items-center justify-center transition-all",
          completed
            ? "bg-green-500 text-white"
            : "border-2 border-gray-300 dark:border-gray-600",
        )}
      >
        {completed && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
          >
            <Check className="size-5" />
          </motion.div>
        )}
      </div>
    </motion.button>
  );
}

export default HabitCard;
