import { cn } from "@/lib/utils/cn";
import type { Severity } from "@/lib/utils/grades";
import { getSeverityBg } from "@/lib/utils/grades";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "severity";
  severity?: Severity;
  className?: string;
  pulse?: boolean;
}

function Badge({
  children,
  variant = "default",
  severity,
  className,
  pulse = false,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "default" &&
          "bg-radar-600/10 text-radar-400",
        variant === "severity" && severity && getSeverityBg(severity),
        pulse && severity === "critical" && "animate-severity-pulse",
        className,
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
