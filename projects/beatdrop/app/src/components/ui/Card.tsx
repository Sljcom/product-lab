import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  children: ReactNode;
}

function Card({ hoverable = false, className, children, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-bg-surface border border-border rounded-[var(--radius-lg)] shadow-card p-5",
        hoverable &&
          "transition-all duration-150 hover:border-border-hover hover:-translate-y-0.5 cursor-pointer",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
