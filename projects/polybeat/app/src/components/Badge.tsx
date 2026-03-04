import clsx from "clsx";
import type { ReactNode } from "react";

interface BadgeProps {
  variant?: "default" | "cyan" | "magenta" | "lime" | "orange" | "violet";
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-surface-light text-text-secondary border border-border": variant === "default",
          "bg-cyan-beat/10 text-cyan-beat border border-cyan-beat/20": variant === "cyan",
          "bg-magenta-pulse/10 text-magenta-pulse border border-magenta-pulse/20": variant === "magenta",
          "bg-lime-drop/10 text-lime-drop border border-lime-drop/20": variant === "lime",
          "bg-solar-flare/10 text-solar-flare border border-solar-flare/20": variant === "orange",
          "bg-violet-wave/10 text-violet-wave border border-violet-wave/20": variant === "violet",
        },
        className,
      )}
    >
      {children}
    </span>
  );
}
