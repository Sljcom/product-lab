import { motion } from "framer-motion";
import clsx from "clsx";
import { getCategoryIcon } from "@/lib/categoryIcons.tsx";
import { formatCurrency } from "@/lib/format.ts";
import { getThermometerColorClass } from "@/lib/constants.ts";
import type { BudgetStatus } from "@/types/category.ts";
import type { Currency } from "@/types/app.ts";

interface ThermometerProps {
  status: BudgetStatus;
  currency: Currency;
  onClick?: () => void;
}

export function Thermometer({ status, currency, onClick }: ThermometerProps) {
  const { categoryName, icon, color, budget, spent, remaining, percentage, daysLeft } = status;
  const Icon = getCategoryIcon(icon);
  const fillPercent = Math.min(percentage, 100);
  const isOver = percentage > 100;
  const colorClass = getThermometerColorClass(percentage);

  return (
    <button
      onClick={onClick}
      className="w-full rounded-[var(--radius-card)] bg-surface p-4 text-left shadow-sm ring-1 ring-border transition-shadow hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <div
          className="flex size-10 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${color}20`, color }}
        >
          <Icon className="size-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-text-primary">{categoryName}</h3>
            <span className="font-mono text-xs text-text-muted">{daysLeft}d left</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-sm font-medium text-text-primary">
              {formatCurrency(spent, currency)}
            </span>
            <span className="font-mono text-xs text-text-muted">
              / {formatCurrency(budget, currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Thermometer bar */}
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-surface-hover">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${fillPercent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={clsx(
            "h-full rounded-full",
            colorClass,
            isOver && "animate-pulse",
          )}
        />
      </div>

      <div className="mt-1.5 flex items-center justify-between">
        <span className={clsx(
          "text-xs font-medium",
          isOver ? "text-danger-500" : "text-text-muted",
        )}>
          {isOver
            ? `${formatCurrency(Math.abs(remaining), currency)} over`
            : `${formatCurrency(remaining, currency)} left`}
        </span>
        <span className={clsx(
          "font-mono text-xs font-medium",
          isOver ? "text-danger-500" : "text-text-muted",
        )}>
          {percentage.toFixed(0)}%
        </span>
      </div>
    </button>
  );
}
