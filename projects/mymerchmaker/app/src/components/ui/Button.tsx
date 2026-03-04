"use client";

import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  className,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        // Base styles
        "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:pointer-events-none disabled:opacity-50",
        // Variant styles
        {
          // Primary — gradient lit from above, brand shadow glow
          [clsx(
            "rounded-lg bg-gradient-to-b from-brand-500 to-brand-600 text-white",
            "shadow-[0_1px_2px_rgba(0,0,0,0.1),0_2px_8px_rgba(37,99,235,0.2)]",
            "hover:from-brand-500 hover:to-brand-700 hover:brightness-110 hover:shadow-[0_2px_4px_rgba(0,0,0,0.1),0_4px_16px_rgba(37,99,235,0.3)]",
            "active:scale-[0.96] active:brightness-95 active:shadow-[0_1px_1px_rgba(0,0,0,0.1),0_1px_4px_rgba(37,99,235,0.15)]",
          )]: variant === "primary",
          // Secondary — accent gradient
          [clsx(
            "rounded-lg bg-gradient-to-b from-accent-500 to-accent-600 text-white",
            "shadow-[0_1px_2px_rgba(0,0,0,0.1),0_2px_8px_rgba(192,38,211,0.2)]",
            "hover:from-accent-500 hover:to-accent-700 hover:brightness-110 hover:shadow-[0_2px_4px_rgba(0,0,0,0.1),0_4px_16px_rgba(192,38,211,0.3)]",
            "active:scale-[0.96] active:brightness-95 active:shadow-[0_1px_1px_rgba(0,0,0,0.1),0_1px_4px_rgba(192,38,211,0.15)]",
          )]: variant === "secondary",
          // Outline — subtle base shadow, brand glow on hover
          [clsx(
            "rounded-lg border border-gray-300 bg-white text-gray-700 shadow-sm",
            "hover:border-gray-400 hover:bg-gray-50 hover:shadow-[0_1px_3px_rgba(0,0,0,0.08),0_2px_8px_rgba(37,99,235,0.08)]",
            "active:scale-[0.97] active:bg-gray-100 active:shadow-none",
            "dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:shadow-none",
            "dark:hover:border-gray-500 dark:hover:bg-gray-700 dark:hover:shadow-[0_2px_8px_rgba(37,99,235,0.12)]",
            "dark:active:bg-gray-600",
          )]: variant === "outline",
          // Ghost — no shadow, subtle bg on hover, press feedback
          [clsx(
            "rounded-lg text-gray-700",
            "hover:bg-gray-100",
            "active:scale-[0.97] active:bg-gray-200",
            "dark:text-gray-300 dark:hover:bg-gray-800 dark:active:bg-gray-700",
          )]: variant === "ghost",
          // Danger — red gradient, red shadow glow
          [clsx(
            "rounded-lg bg-gradient-to-b from-red-500 to-red-600 text-white",
            "shadow-[0_1px_2px_rgba(0,0,0,0.1),0_2px_8px_rgba(220,38,38,0.2)]",
            "hover:from-red-500 hover:to-red-700 hover:brightness-110 hover:shadow-[0_2px_4px_rgba(0,0,0,0.1),0_4px_16px_rgba(220,38,38,0.3)]",
            "active:scale-[0.96] active:brightness-95 active:shadow-[0_1px_1px_rgba(0,0,0,0.1),0_1px_4px_rgba(220,38,38,0.15)]",
          )]: variant === "danger",
        },
        // Size styles (with gap for icon+text spacing)
        {
          "gap-1.5 px-3 py-1.5 text-sm": size === "sm",
          "gap-2 px-4 py-2 text-sm": size === "md",
          "gap-2.5 px-6 py-3 text-base": size === "lg",
        },
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="h-4 w-4 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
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
