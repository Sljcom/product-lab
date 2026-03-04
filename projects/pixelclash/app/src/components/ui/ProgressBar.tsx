import { cn } from "@/lib/utils";

type BarColor = "cyan" | "magenta" | "green" | "amber";

interface ProgressBarProps {
  value: number;
  max?: number;
  /** Color of the progress fill. Alias: variant */
  color?: BarColor;
  /** Alias for color */
  variant?: BarColor | string;
  size?: "xs" | "sm" | "md";
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  color,
  variant,
  size = "sm",
  label,
  showValue = false,
  className,
}: ProgressBarProps) {
  // Support variant as alias for color
  const resolvedColor: BarColor = (color ?? (variant as BarColor | undefined) ?? "cyan") as BarColor;
  const safeColor: BarColor = ["cyan", "magenta", "green", "amber"].includes(resolvedColor)
    ? resolvedColor
    : "cyan";
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="flex justify-between mb-1">
          {label && <span className="text-xs text-ash">{label}</span>}
          {showValue && <span className="text-xs text-ash">{value}/{max}</span>}
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full bg-slate overflow-hidden",
          { xs: "h-1", sm: "h-1.5", md: "h-2.5" }[size]
        )}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            {
              cyan: "bg-cyan",
              magenta: "bg-magenta",
              green: "bg-pixel-green",
              amber: "bg-amber",
            }[safeColor]
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
