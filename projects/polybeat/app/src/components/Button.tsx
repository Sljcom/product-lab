import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-heading font-bold",
        "transition-all duration-200 active:scale-[0.98]",
        "focus:outline-none focus:ring-2 focus:ring-cyan-beat/50 focus:ring-offset-2 focus:ring-offset-void",
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100",
        {
          "bg-cyan-beat text-void hover:bg-cyan-beat/90 shadow-[0_0_20px_rgba(0,245,255,0.2)]":
            variant === "primary",
          "bg-surface-light text-text-primary border border-border hover:border-cyan-beat/40 hover:bg-surface-light/80":
            variant === "secondary",
          "text-text-secondary hover:text-text-primary hover:bg-surface-light":
            variant === "ghost",
        },
        {
          "px-3 py-1.5 text-xs": size === "sm",
          "px-5 py-2.5 text-sm": size === "md",
          "px-7 py-3.5 text-base": size === "lg",
        },
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
