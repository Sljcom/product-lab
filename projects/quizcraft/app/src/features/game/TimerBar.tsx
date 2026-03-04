import clsx from "clsx";

interface TimerBarProps {
  timeRemaining: number;
  timeLimit: number;
}

function TimerBar({ timeRemaining, timeLimit }: TimerBarProps) {
  const percentage = timeLimit > 0 ? (timeRemaining / timeLimit) * 100 : 0;

  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
      <div
        className={clsx(
          "h-full rounded-full transition-all duration-1000 ease-linear",
          percentage > 50 ? "bg-violet-500" : percentage > 20 ? "bg-yellow-500" : "bg-red-500"
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

export default TimerBar;
