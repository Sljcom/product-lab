import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  isLoading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  isLoading = false,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={clsx(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-5 py-2.5 text-base": size === "md",
          "px-7 py-3.5 text-lg": size === "lg",
        },
        {
          "bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800":
            variant === "primary",
          "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 active:bg-gray-100":
            variant === "secondary",
          "text-gray-600 hover:bg-gray-100 hover:text-gray-900":
            variant === "ghost",
          "bg-danger-500 text-white hover:bg-red-700 active:bg-red-800":
            variant === "danger",
        },
        (disabled || isLoading) && "pointer-events-none opacity-50",
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="mr-2 inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
}
