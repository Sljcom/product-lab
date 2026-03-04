import { Flame } from "lucide-react";
import clsx from "clsx";

interface StreakCounterProps {
  streak: number;
}

export function StreakCounter({ streak }: StreakCounterProps) {
  const isActive = streak > 0;

  return (
    <div className="flex items-center gap-2">
      <div
        className={clsx(
          "flex size-10 items-center justify-center rounded-full",
          isActive ? "bg-orange-100" : "bg-gray-100"
        )}
      >
        <Flame
          className={clsx(
            "size-6",
            isActive
              ? "fill-orange-500 text-orange-500"
              : "text-gray-300"
          )}
        />
      </div>
      <div>
        <p className="text-xl font-bold text-gray-900">{streak}</p>
        <p className="text-xs text-gray-500">day streak</p>
      </div>
    </div>
  );
}
