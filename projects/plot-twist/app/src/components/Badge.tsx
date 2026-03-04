import clsx from "clsx";

interface BadgeProps {
  variant?: "violet" | "orange" | "pink" | "emerald" | "default";
  children: React.ReactNode;
  className?: string;
}

function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-[var(--radius-badge)] px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-violet-500/20 text-violet-400": variant === "violet",
          "bg-orange-500/20 text-orange-500": variant === "orange",
          "bg-pink-500/20 text-pink-500": variant === "pink",
          "bg-emerald-500/20 text-emerald-500": variant === "emerald",
          "bg-slate-soft text-lavender": variant === "default",
        },
        className,
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
