import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/lib/format.ts";
import type { Transaction } from "@/types/transaction.ts";
import type { Currency } from "@/types/app.ts";

interface DailyChartProps {
  transactions: Transaction[];
  currency: Currency;
}

export function DailyChart({ transactions, currency }: DailyChartProps) {
  // Build last 7 days data
  const days: { label: string; date: string; amount: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0] ?? "";
    const dayLabel = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(d);
    const dayTotal = transactions
      .filter((t) => t.date === dateStr && t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    days.push({ label: dayLabel, date: dateStr, amount: dayTotal });
  }

  return (
    <div className="rounded-[var(--radius-card)] bg-surface p-4 shadow-sm ring-1 ring-border lg:p-6">
      <h2 className="font-heading text-base font-semibold text-text-primary">Daily Spending</h2>
      <p className="mt-0.5 text-xs text-text-muted">Last 7 days</p>

      <div className="mt-4 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={days} barSize={24}>
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "var(--color-text-muted)" }}
            />
            <YAxis hide />
            <Tooltip
              formatter={(value: number) => [formatCurrency(value, currency), "Spent"]}
              contentStyle={{
                fontSize: 12,
                borderRadius: 8,
                border: "1px solid var(--color-border)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-text-primary)",
              }}
              cursor={{ fill: "var(--color-surface-hover)", radius: 4 }}
            />
            <Bar dataKey="amount" fill="var(--color-primary-500)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
