import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "default" | "pro" | "rank" | "difficulty";
  children: React.ReactNode;
  className?: string;
}

function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-brand-accent-muted text-brand-accent": variant === "default",
          "bg-gradient-to-r from-brand-accent to-brand-accent-hover text-white": variant === "pro",
          "bg-brand-warning/20 text-brand-warning": variant === "rank",
          "bg-brand-surface border border-brand-border text-brand-text-secondary": variant === "difficulty",
        },
        className,
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
