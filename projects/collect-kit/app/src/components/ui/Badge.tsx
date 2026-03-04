import clsx from "clsx";

interface BadgeProps {
  variant?: "amber" | "mint" | "rose" | "neutral" | "pro";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "neutral", children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-pill px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-amber-dim text-amber": variant === "amber",
          "bg-mint-dim text-mint": variant === "mint",
          "bg-rose-dim text-rose": variant === "rose",
          "bg-surface-elevated text-ash border border-border": variant === "neutral",
          "bg-gradient-to-r from-amber/20 to-amber-light/20 text-amber border border-amber/30": variant === "pro",
        },
        className,
      )}
    >
      {children}
    </span>
  );
}
