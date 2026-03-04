import clsx from "clsx";

interface BadgeProps {
  variant?: "default" | "primary" | "coral" | "amber";
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "default",
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        {
          "bg-surface-alt text-text-secondary": variant === "default",
          "bg-primary-100 text-primary-700": variant === "primary",
          "bg-coral-100 text-coral-600": variant === "coral",
          "bg-amber-100 text-amber-600": variant === "amber",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
