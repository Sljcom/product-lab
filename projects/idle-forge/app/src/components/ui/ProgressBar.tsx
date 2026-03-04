import clsx from "clsx";

interface ProgressBarProps {
  value: number; // 0-1
  color?: "ember" | "forge-red" | "mithril" | "copper-green" | "molten";
  size?: "sm" | "md";
  className?: string;
  showLabel?: boolean;
}

const colorMap = {
  ember: "bg-ember",
  "forge-red": "bg-forge-red",
  mithril: "bg-mithril",
  "copper-green": "bg-copper-green",
  molten: "bg-molten",
} as const;

export function ProgressBar({
  value,
  color = "ember",
  size = "sm",
  className,
  showLabel = false,
}: ProgressBarProps) {
  const pct = Math.min(1, Math.max(0, value)) * 100;

  return (
    <div className={clsx("relative w-full", className)}>
      <div
        className={clsx(
          "w-full overflow-hidden rounded-full bg-ash/60",
          size === "sm" ? "h-1.5" : "h-3"
        )}
      >
        <div
          className={clsx(
            "h-full rounded-full transition-all duration-300 ease-out",
            colorMap[color]
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="absolute right-0 -top-5 font-mono text-xs text-smoke">
          {Math.floor(pct)}%
        </span>
      )}
    </div>
  );
}
