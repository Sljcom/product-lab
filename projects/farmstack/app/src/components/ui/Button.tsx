import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "harvest" | "danger";
  size?: "sm" | "md" | "lg";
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
      {...props}
      className={clsx(
        "inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-meadow-500",
        "active:scale-95 disabled:pointer-events-none disabled:opacity-50",
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-4 py-2 text-sm": size === "md",
          "px-6 py-3 text-base": size === "lg",
        },
        {
          "bg-meadow-500 text-white hover:bg-meadow-600 shadow-sm": variant === "primary",
          "bg-cream border border-soil-200 text-soil-700 hover:bg-soil-50": variant === "secondary",
          "text-soil-600 hover:bg-soil-100 hover:text-soil-800": variant === "ghost",
          "bg-harvest-400 text-soil-800 hover:bg-harvest-500 shadow-sm font-bold": variant === "harvest",
          "bg-red-500 text-white hover:bg-red-600 shadow-sm": variant === "danger",
        },
        className
      )}
      style={{ fontFamily: "Nunito, system-ui, sans-serif" }}
    >
      {children}
    </button>
  );
}
