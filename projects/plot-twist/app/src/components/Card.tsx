import clsx from "clsx";
import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: "violet" | "pink" | "orange" | "none";
  hover?: boolean;
}

function Card({ glow = "none", hover = false, className, children, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-[var(--radius-card)] border border-slate-soft bg-charcoal p-4",
        "transition-all duration-200",
        hover && "hover:border-violet-400/40 hover:bg-slate-soft/40 cursor-pointer",
        {
          "shadow-[0_0_20px_rgba(124,58,237,0.15)] border-violet-400/30": glow === "violet",
          "shadow-[0_0_20px_rgba(236,72,153,0.15)] border-pink-500/30": glow === "pink",
          "shadow-[0_0_20px_rgba(249,115,22,0.15)] border-orange-500/30": glow === "orange",
        },
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
