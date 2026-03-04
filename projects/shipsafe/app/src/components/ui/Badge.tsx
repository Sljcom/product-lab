import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "default" | "critical" | "warning" | "safe" | "indigo";
  size?: "sm" | "md";
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "default",
  size = "sm",
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        {
          "bg-gray-100 text-gray-700": variant === "default",
          "bg-critical-bg text-critical": variant === "critical",
          "bg-warning-bg text-warning": variant === "warning",
          "bg-safe-bg text-safe": variant === "safe",
          "bg-indigo-subtle text-indigo": variant === "indigo",
        },
        {
          "px-2 py-0.5 text-xs": size === "sm",
          "px-2.5 py-1 text-sm": size === "md",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
