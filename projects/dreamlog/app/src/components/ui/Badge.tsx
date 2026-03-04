import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  variant?: "default" | "success" | "warning" | "danger" | "premium";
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
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        {
          "bg-dusk-light text-mist": variant === "default",
          "bg-mint/15 text-mint": variant === "success",
          "bg-amber/15 text-amber": variant === "warning",
          "bg-coral/15 text-coral": variant === "danger",
          "bg-lavender/15 text-lavender-light": variant === "premium",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
