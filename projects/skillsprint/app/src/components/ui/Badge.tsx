import clsx from "clsx";
import type { ReactNode } from "react";

interface BadgeProps {
  variant?: "default" | "primary" | "success" | "warning" | "danger";
  size?: "sm" | "md";
  children: ReactNode;
}

export function Badge({
  variant = "default",
  size = "sm",
  children,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full font-medium",
        {
          "px-2 py-0.5 text-xs": size === "sm",
          "px-3 py-1 text-sm": size === "md",
        },
        {
          "bg-gray-100 text-gray-700": variant === "default",
          "bg-primary-100 text-primary-700": variant === "primary",
          "bg-green-100 text-green-700": variant === "success",
          "bg-amber-100 text-amber-700": variant === "warning",
          "bg-red-100 text-red-700": variant === "danger",
        }
      )}
    >
      {children}
    </span>
  );
}
