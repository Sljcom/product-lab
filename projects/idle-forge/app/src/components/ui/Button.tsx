import clsx from "clsx";
import type { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={clsx(
        "inline-flex items-center justify-center rounded-lg font-sans font-medium transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-shadow",
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-4 py-2 text-sm": size === "md",
          "px-6 py-3 text-base": size === "lg",
        },
        {
          "bg-ember text-parchment hover:bg-ember-light active:bg-ember-dark shadow-md shadow-ember/20":
            variant === "primary",
          "border border-ash bg-steel text-smoke hover:bg-ash hover:text-parchment":
            variant === "secondary",
          "text-smoke hover:bg-steel hover:text-parchment":
            variant === "ghost",
          "bg-forge-red text-parchment hover:bg-forge-red/80":
            variant === "danger",
        },
        disabled && "pointer-events-none opacity-40",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
