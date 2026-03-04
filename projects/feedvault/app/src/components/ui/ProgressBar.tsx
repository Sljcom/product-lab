import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  size?: "sm" | "md" | "lg";
  color?: "brand" | "accent" | "success";
  className?: string;
}

function ProgressBar({ value, size = "sm", color = "brand", className }: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  const sizes: Record<NonNullable<ProgressBarProps["size"]>, string> = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3",
  };

  const colors: Record<NonNullable<ProgressBarProps["color"]>, string> = {
    brand: "bg-indigo-600",
    accent: "bg-amber-500",
    success: "bg-emerald-500",
  };

  return (
    <div
      className={cn("w-full rounded-full bg-gray-200", sizes[size], className)}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("rounded-full transition-all duration-300", sizes[size], colors[color])}
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  );
}

export { ProgressBar };
export type { ProgressBarProps };
