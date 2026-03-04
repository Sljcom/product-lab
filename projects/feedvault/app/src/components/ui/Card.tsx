import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated";
  hoverable?: boolean;
  children: ReactNode;
}

function Card({
  variant = "default",
  hoverable = false,
  children,
  className,
  ...props
}: CardProps) {
  const base = "rounded-xl border bg-white";

  const variants: Record<NonNullable<CardProps["variant"]>, string> = {
    default: "border-gray-200 shadow-none",
    elevated: "border-gray-200 shadow-md",
  };

  return (
    <div
      className={cn(
        base,
        variants[variant],
        hoverable &&
          "hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Card };
export type { CardProps };
