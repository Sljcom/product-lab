import clsx from "clsx";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-xl border border-ash/50 bg-steel p-4",
        hover && "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ember/5 hover:border-ash",
        className
      )}
    >
      {children}
    </div>
  );
}
