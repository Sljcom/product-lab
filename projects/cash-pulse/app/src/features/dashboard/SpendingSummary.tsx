import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import clsx from "clsx";
import { formatCurrency, formatPercentChange } from "@/lib/format.ts";
import type { BudgetStatus } from "@/types/category.ts";
import type { Currency } from "@/types/app.ts";

interface SpendingSummaryProps {
  statuses: BudgetStatus[];
  totalSpent: number;
  totalIncome: number;
  previousMonthSpent: number;
  currency: Currency;
}

export function SpendingSummary({
  statuses,
  totalSpent,
  totalIncome,
  previousMonthSpent,
  currency,
}: SpendingSummaryProps) {
  const chartData = statuses
    .filter((s) => s.spent > 0)
    .map((s) => ({ name: s.categoryName, value: s.spent, color: s.color }));

  const change = previousMonthSpent > 0
    ? formatPercentChange(totalSpent, previousMonthSpent)
    : null;
  const isUp = change ? totalSpent > previousMonthSpent : false;
  const isDown = change ? totalSpent < previousMonthSpent : false;

  return (
    <div className="rounded-[var(--radius-card)] bg-surface p-4 shadow-sm ring-1 ring-border lg:p-6">
      <h2 className="font-heading text-base font-semibold text-text-primary">This Month</h2>

      <div className="mt-4 flex items-center gap-6">
        {/* Donut chart */}
        <div className="size-28 shrink-0">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={50}
                  paddingAngle={2}
                  strokeWidth={0}
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => formatCurrency(value, currency)}
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid var(--color-border)",
                    backgroundColor: "var(--color-surface)",
                    color: "var(--color-text-primary)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex size-full items-center justify-center rounded-full border-4 border-dashed border-border">
              <span className="text-xs text-text-muted">No data</span>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="flex-1 space-y-3">
          <div>
            <p className="text-xs font-medium text-text-muted">Total Spent</p>
            <p className="font-mono text-xl font-bold text-text-primary">
              {formatCurrency(totalSpent, currency)}
            </p>
            {change && (
              <div className={clsx("mt-0.5 flex items-center gap-1 text-xs font-medium",
                isUp ? "text-danger-500" : isDown ? "text-success-500" : "text-text-muted",
              )}>
                {isUp ? <TrendingUp className="size-3" /> : isDown ? <TrendingDown className="size-3" /> : <Minus className="size-3" />}
                {change} vs last month
              </div>
            )}
          </div>
          <div>
            <p className="text-xs font-medium text-text-muted">Income</p>
            <p className="font-mono text-lg font-semibold text-success-500">
              {formatCurrency(totalIncome, currency)}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-text-muted">Net</p>
            <p className={clsx(
              "font-mono text-lg font-semibold",
              totalIncome - totalSpent >= 0 ? "text-success-500" : "text-danger-500",
            )}>
              {formatCurrency(totalIncome - totalSpent, currency)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
