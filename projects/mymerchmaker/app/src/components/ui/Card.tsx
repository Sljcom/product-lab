"use client";

import clsx from "clsx";

interface CardProps {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  hover?: boolean;
  variant?: "default" | "elevated" | "interactive";
}

export function Card({ className, children, onClick, hover = false, variant = "default" }: CardProps) {
  const Component = onClick ? "button" : "div";

  return (
    <Component
      className={clsx(
        "rounded-xl border bg-white p-4 transition-[box-shadow,border-color,transform] duration-200 dark:bg-gray-900",
        // Variant styles
        {
          // Default — subtle shadow for depth
          "border-gray-200 shadow-sm dark:border-gray-700":
            variant === "default",
          // Elevated — stronger multi-layer shadow for modals/overlays
          [clsx(
            "border-gray-200 dark:border-gray-700",
            "shadow-[0_1px_3px_rgba(0,0,0,0.06),0_4px_16px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)]",
          )]: variant === "elevated",
          // Interactive — hover shadow expansion, subtle brand border tint, press feedback
          [clsx(
            "border-gray-200 shadow-sm dark:border-gray-700",
            "hover:border-brand-200/60 hover:shadow-[0_2px_8px_rgba(0,0,0,0.06),0_4px_16px_rgba(37,99,235,0.06)]",
            "dark:hover:border-brand-700/60 dark:hover:shadow-[0_2px_8px_rgba(37,99,235,0.1)]",
            "active:scale-[0.99]",
          )]: variant === "interactive",
        },
        // Legacy hover prop (backward compatible with existing usage)
        hover && variant === "default" && "hover:-translate-y-0.5 hover:shadow-md",
        onClick && "cursor-pointer text-left active:scale-[0.98]",
        className
      )}
      onClick={onClick}
    >
      {children}
    </Component>
  );
}
