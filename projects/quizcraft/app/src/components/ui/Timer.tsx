import clsx from "clsx";

interface TimerProps {
  timeRemaining: number;
  totalTime: number;
}

export function Timer({ timeRemaining, totalTime }: TimerProps) {
  const progress = totalTime > 0 ? timeRemaining / totalTime : 0;
  const isUrgent = timeRemaining <= 5;

  return (
    <div className="flex items-center gap-3">
      <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-gray-200">
        <div
          className={clsx(
            "absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-linear",
            isUrgent ? "bg-red-500" : progress > 0.5 ? "bg-green-500" : "bg-yellow-500"
          )}
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <span
        className={clsx(
          "min-w-[2rem] text-center text-lg font-bold tabular-nums",
          isUrgent ? "text-red-600" : "text-gray-700"
        )}
      >
        {timeRemaining}
      </span>
    </div>
  );
}
