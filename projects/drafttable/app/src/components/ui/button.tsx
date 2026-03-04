import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  type = "button",
  fullWidth = false,
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-4 py-2 text-sm": size === "md",
          "px-6 py-3 text-base": size === "lg",
        },
        {
          "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800":
            variant === "primary",
          "border border-surface-300 bg-white text-surface-700 hover:bg-surface-50 active:bg-surface-100":
            variant === "secondary",
          "text-surface-600 hover:bg-surface-100 hover:text-surface-900":
            variant === "ghost",
          "bg-red-600 text-white hover:bg-red-700 active:bg-red-800":
            variant === "danger",
        },
        (disabled || loading) && "pointer-events-none opacity-50",
        fullWidth && "w-full",
        className
      )}
      {...rest}
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  );
}
