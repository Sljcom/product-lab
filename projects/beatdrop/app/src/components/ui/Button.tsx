import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center font-medium transition-all duration-150 font-sans",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
        "rounded-[var(--radius-md)]",
        {
          "px-4 py-2 text-sm gap-1.5": size === "sm",
          "px-5 py-2.5 text-sm gap-2": size === "md",
          "px-6 py-3 text-base gap-2": size === "lg",
        },
        {
          "bg-violet text-white hover:bg-violet-hover hover:shadow-glow-violet active:scale-[0.98]":
            variant === "primary",
          "bg-bg-surface text-text-body border border-border hover:border-violet hover:text-text-bright active:bg-bg-elevated":
            variant === "secondary",
          "text-text-muted hover:bg-bg-elevated hover:text-text-body":
            variant === "ghost",
          "bg-error text-white hover:bg-red-600 active:scale-[0.98]":
            variant === "danger",
        },
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
