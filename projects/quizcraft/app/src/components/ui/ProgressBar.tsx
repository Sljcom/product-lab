import clsx from "clsx";

interface ProgressBarProps {
  value: number;
  max: number;
  color?: "violet" | "green" | "red" | "yellow";
  size?: "sm" | "md";
  animated?: boolean;
  className?: string;
}

function ProgressBar({
  value,
  max,
  color = "violet",
  size = "md",
  animated = false,
  className,
}: ProgressBarProps) {
  const percentage = max > 0 ? Math.min(100, (value / max) * 100) : 0;

  return (
    <div
      className={clsx(
        "w-full overflow-hidden rounded-full bg-gray-200",
        {
          "h-1.5": size === "sm",
          "h-3": size === "md",
        },
        className
      )}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div
        className={clsx(
          "h-full rounded-full transition-all duration-300",
          {
            "bg-violet-600": color === "violet",
            "bg-green-500": color === "green",
            "bg-red-500": color === "red",
            "bg-yellow-500": color === "yellow",
          },
          animated && "animate-pulse"
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

export default ProgressBar;
