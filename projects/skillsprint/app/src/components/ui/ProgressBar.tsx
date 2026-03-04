import clsx from "clsx";

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: "primary" | "success" | "warning" | "accent";
  size?: "sm" | "md";
  showLabel?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  color = "primary",
  size = "md",
  showLabel = false,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className="flex items-center gap-2">
      <div
        className={clsx("w-full overflow-hidden rounded-full bg-gray-200", {
          "h-1.5": size === "sm",
          "h-2.5": size === "md",
        })}
      >
        <div
          className={clsx("h-full rounded-full transition-all duration-500", {
            "bg-primary-500": color === "primary",
            "bg-success-500": color === "success",
            "bg-warning-500": color === "warning",
            "bg-accent-500": color === "accent",
          })}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel ? (
        <span className="shrink-0 text-xs font-medium text-gray-500">
          {Math.round(percentage)}%
        </span>
      ) : null}
    </div>
  );
}
