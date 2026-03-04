import clsx from "clsx";

interface ProgressBarProps {
  value: number; // 0 to 1
  color?: "green" | "gold" | "blue";
  className?: string;
  animated?: boolean;
}

export function ProgressBar({
  value,
  color = "green",
  className,
  animated = true,
}: ProgressBarProps) {
  const pct = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  return (
    <div
      className={clsx("h-2 w-full overflow-hidden rounded-full bg-soil-100", className)}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={clsx(
          "h-full rounded-full transition-all",
          animated && "duration-500",
          {
            "bg-meadow-500": color === "green",
            "bg-harvest-400": color === "gold",
            "bg-sky-300": color === "blue",
          }
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
