import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center font-medium transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        {
          "px-3 py-1.5 text-sm rounded-md gap-1.5": size === "sm",
          "px-4 py-2 text-sm rounded-lg gap-2": size === "md",
          "px-6 py-3 text-base rounded-lg gap-2": size === "lg",
        },
        {
          "bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 shadow-sm":
            variant === "primary",
          "border border-border bg-surface text-text-primary hover:bg-surface-alt active:bg-surface-alt":
            variant === "secondary",
          "text-text-secondary hover:bg-surface-alt hover:text-text-primary":
            variant === "ghost",
          "bg-error text-white hover:bg-coral-600 active:bg-coral-600":
            variant === "danger",
        },
        className
      )}
      {...props}
    >
      {loading && (
        <svg
          className="size-4 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
