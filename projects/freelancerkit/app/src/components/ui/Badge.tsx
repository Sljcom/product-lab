import clsx from "clsx";
import type { ReactNode } from "react";

interface BadgeProps {
  variant?: "gray" | "blue" | "green" | "yellow" | "red" | "purple";
  children: ReactNode;
}

function Badge({ variant = "gray", children }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-gray-100 text-gray-700": variant === "gray",
          "bg-blue-100 text-blue-700": variant === "blue",
          "bg-green-100 text-green-700": variant === "green",
          "bg-yellow-100 text-yellow-700": variant === "yellow",
          "bg-red-100 text-red-700": variant === "red",
          "bg-purple-100 text-purple-700": variant === "purple",
        },
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
