import clsx from "clsx";
import type { ReactNode } from "react";

interface BadgeProps {
  variant?: "violet" | "pink" | "cyan" | "lime" | "muted";
  children: ReactNode;
  className?: string;
}

function Badge({ variant = "violet", className, children }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-full)] text-xs font-medium",
        {
          "bg-violet/15 text-violet": variant === "violet",
          "bg-pink/15 text-pink": variant === "pink",
          "bg-cyan/15 text-cyan": variant === "cyan",
          "bg-lime/15 text-lime": variant === "lime",
          "bg-bg-elevated text-text-muted": variant === "muted",
        },
        className,
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
