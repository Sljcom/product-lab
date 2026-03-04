import clsx from "clsx";

type BadgeVariant = "compliant" | "warning" | "non_compliant" | "draft" | "pro" | "studio" | "info";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  compliant: "bg-success-light text-success",
  warning: "bg-warning-light text-warning",
  non_compliant: "bg-error-light text-error",
  draft: "bg-mist text-slate",
  pro: "bg-craft-gold-light text-craft-gold border border-craft-gold",
  studio: "bg-info-light text-forge-blue border border-forge-blue",
  info: "bg-info-light text-info",
};

function Badge({ variant, children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-pill px-2.5 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
