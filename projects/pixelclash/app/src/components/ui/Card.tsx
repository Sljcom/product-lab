import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glow?: "cyan" | "green" | "magenta" | "none";
  padding?: "none" | "sm" | "md" | "lg";
}

export function Card({
  children,
  glow = "none",
  padding = "md",
  className,
  ...props
}: CardProps) {
  const glows = {
    none: "shadow-card",
    cyan: "shadow-active",
    green: "shadow-win",
    magenta: "shadow-[0_0_16px_rgba(255,45,123,0.2)]",
  };

  const paddings = {
    none: "",
    sm: "p-3",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={cn(
        "bg-charcoal border border-dim rounded-xl transition-shadow duration-200",
        glows[glow],
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
