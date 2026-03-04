import clsx from "clsx";

interface StatCardProps {
  value: string;
  label: string;
  trend?: { value: string; positive: boolean } | null;
  className?: string;
}

function StatCard({ value, label, trend, className }: StatCardProps) {
  return (
    <div
      className={clsx(
        "rounded-lg border border-border bg-surface p-3",
        className
      )}
    >
      <p className="font-heading text-2xl font-bold text-text">{value}</p>
      <p className="text-xs text-text-secondary">{label}</p>
      {trend && (
        <p
          className={clsx(
            "mt-1 text-xs font-medium",
            trend.positive ? "text-success" : "text-warning"
          )}
        >
          {trend.value}
        </p>
      )}
    </div>
  );
}

export default StatCard;
