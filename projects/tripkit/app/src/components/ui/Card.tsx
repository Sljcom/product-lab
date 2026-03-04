import clsx from "clsx";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export function Card({ children, className, onClick, hoverable = false }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        "rounded-xl border border-gray-200 bg-white p-4 shadow-sm",
        hoverable && "cursor-pointer transition-shadow hover:shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}
