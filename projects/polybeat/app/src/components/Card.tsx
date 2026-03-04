import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: "cyan" | "magenta" | "lime" | "none";
  hover?: boolean;
  children: ReactNode;
}

export function Card({
  glow = "none",
  hover = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-xl border border-border bg-surface",
        hover && "cursor-pointer transition-all duration-200 hover:border-cyan-beat/30 hover:bg-surface-light",
        {
          "shadow-[0_0_30px_rgba(0,245,255,0.08)]": glow === "cyan",
          "shadow-[0_0_30px_rgba(255,0,229,0.08)]": glow === "magenta",
          "shadow-[0_0_30px_rgba(173,255,47,0.08)]": glow === "lime",
        },
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
