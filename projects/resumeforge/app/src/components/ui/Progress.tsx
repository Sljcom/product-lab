import clsx from "clsx";

interface ProgressProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  colorByValue?: boolean;
  className?: string;
}

function Progress({
  value,
  max = 100,
  size = "md",
  showLabel = false,
  colorByValue = false,
  className,
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const barColor = colorByValue
    ? percentage < 50
      ? "bg-match-low"
      : percentage < 75
        ? "bg-match-mid"
        : "bg-match-high"
    : "bg-primary";

  return (
    <div className={clsx("w-full", className)}>
      <div
        className={clsx("w-full overflow-hidden rounded-full bg-gray-200", {
          "h-2": size === "sm",
          "h-3": size === "md",
          "h-4": size === "lg",
        })}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={clsx("h-full rounded-full transition-all duration-500 ease-out", barColor)}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-right text-xs font-medium text-gray-500">
          {Math.round(percentage)}%
        </p>
      )}
    </div>
  );
}

export default Progress;
