import { cn } from "@/lib/utils";

type BadgeVariant =
  | "feature"
  | "fix"
  | "improvement"
  | "breaking"
  | "removed"
  | "security"
  | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children?: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  feature:
    "bg-accent-50 text-accent-800 dark:bg-accent-900/30 dark:text-accent-400",
  fix: "bg-fix-100 text-fix-800 dark:bg-fix-500/20 dark:text-fix-500",
  improvement:
    "bg-improve-100 text-improve-800 dark:bg-improve-500/20 dark:text-improve-500",
  breaking:
    "bg-warn-50 text-warn-800 dark:bg-warn-500/20 dark:text-warn-400",
  removed:
    "bg-danger-50 text-danger-800 dark:bg-danger-500/20 dark:text-danger-400",
  security:
    "bg-security-100 text-security-800 dark:bg-security-500/20 dark:text-security-500",
  default:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

const labelMap: Record<BadgeVariant, string> = {
  feature: "Feature",
  fix: "Fix",
  improvement: "Improvement",
  breaking: "Breaking",
  removed: "Removed",
  security: "Security",
  default: "",
};

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children ?? labelMap[variant]}
    </span>
  );
}
