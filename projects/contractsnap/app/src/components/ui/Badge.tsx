import clsx from "clsx";
import type { ContractStatus } from "@/lib/types";

type BadgeColor = "slate" | "blue" | "violet" | "emerald" | "amber" | "rose" | "teal";

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  className?: string;
}

const colorMap: Record<BadgeColor, string> = {
  slate: "bg-slate-100 text-slate-600",
  blue: "bg-blue-50 text-blue-700",
  violet: "bg-violet-50 text-violet-700",
  emerald: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  rose: "bg-rose-50 text-rose-700",
  teal: "bg-teal-50 text-teal-700",
};

function Badge({ children, color = "slate", className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        colorMap[color],
        className
      )}
    >
      {children}
    </span>
  );
}

const statusColorMap: Record<ContractStatus, BadgeColor> = {
  draft: "slate",
  sent: "blue",
  viewed: "violet",
  signed: "emerald",
  expired: "amber",
  void: "rose",
};

interface StatusBadgeProps {
  status: ContractStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const labels: Record<ContractStatus, string> = {
    draft: "Draft",
    sent: "Sent",
    viewed: "Viewed",
    signed: "Signed",
    expired: "Expired",
    void: "Void",
  };
  return (
    <Badge color={statusColorMap[status]} className={className}>
      {labels[status]}
    </Badge>
  );
}

export default Badge;
