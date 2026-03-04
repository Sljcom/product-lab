import { useLiveQuery } from "dexie-react-hooks";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { TrendingUp, Lock } from "lucide-react";
import { db } from "@/db/database.ts";
import { useAppStore } from "@/stores/useAppStore.ts";
import { formatCurrency } from "@/lib/format.ts";
import { getCategoryIcon } from "@/lib/categoryIcons.tsx";

export function InsightsPage() {
  const currency = useAppStore((s) => s.currency);
  const categories = useLiveQuery(() => db.categories.orderBy("sortOrder").toArray());
  const allTransactions = useLiveQuery(() => db.transactions.toArray());

  // Build monthly spending data for last 6 months
  const monthlyData: { month: string; amount: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    const monthStr = `${year}-${String(month).padStart(2, "0")}`;
    const label = new Intl.DateTimeFormat("en-US", { month: "short" }).format(d);
    const amount = (allTransactions ?? [])
      .filter((t) => t.type === "expense" && t.date.startsWith(monthStr))
      .reduce((sum, t) => sum + t.amount, 0);
    monthlyData.push({ month: label, amount });
  }

  // Top spending categories this month
  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const catMap = new Map((categories ?? []).map((c) => [c.id, c]));
  const catSpending = new Map<string, number>();
  (allTransactions ?? [])
    .filter((t) => t.type === "expense" && t.date.startsWith(currentMonth))
    .forEach((t) => {
      catSpending.set(t.categoryId, (catSpending.get(t.categoryId) ?? 0) + t.amount);
    });
  const topCategories = [...catSpending.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, amount]) => ({ id, amount, category: catMap.get(id) }));

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="flex items-center gap-3">
        <TrendingUp className="size-6 text-primary-600" />
        <h1 className="font-heading text-2xl font-bold text-text-primary">Insights</h1>
      </div>

      <div className="mt-6 space-y-6">
        {/* Monthly trend */}
        <div className="rounded-[var(--radius-card)] bg-surface p-4 shadow-sm ring-1 ring-border lg:p-6">
          <h2 className="font-heading text-base font-semibold text-text-primary">Spending Trend</h2>
          <p className="text-xs text-text-muted">Last 6 months</p>
          <div className="mt-4 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--color-text-muted)" }} />
                <YAxis hide />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value, currency), "Spent"]}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                />
                <Line type="monotone" dataKey="amount" stroke="var(--color-primary-600)" strokeWidth={2.5} dot={{ r: 4, fill: "var(--color-primary-600)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top categories */}
        <div className="rounded-[var(--radius-card)] bg-surface p-4 shadow-sm ring-1 ring-border lg:p-6">
          <h2 className="font-heading text-base font-semibold text-text-primary">Top Categories</h2>
          <p className="text-xs text-text-muted">This month by spending</p>
          <div className="mt-4 space-y-3">
            {topCategories.length === 0 && (
              <p className="py-6 text-center text-sm text-text-muted">No spending data this month.</p>
            )}
            {topCategories.map(({ id, amount, category }, i) => {
              const Icon = getCategoryIcon(category?.icon ?? "Wallet");
              const maxAmount = topCategories[0]?.amount ?? 1;
              const pct = (amount / maxAmount) * 100;
              return (
                <div key={id} className="flex items-center gap-3">
                  <span className="w-5 text-center font-mono text-xs text-text-muted">{i + 1}</span>
                  <div className="flex size-8 items-center justify-center rounded-lg" style={{ backgroundColor: `${category?.color ?? "#94A3B8"}20`, color: category?.color ?? "#94A3B8" }}>
                    <Icon className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">{category?.name ?? "Unknown"}</span>
                      <span className="font-mono text-sm font-medium text-text-primary">{formatCurrency(amount, currency)}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-hover">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: category?.color ?? "#94A3B8" }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category month-over-month bar chart */}
        <div className="rounded-[var(--radius-card)] bg-surface p-4 shadow-sm ring-1 ring-border lg:p-6">
          <h2 className="font-heading text-base font-semibold text-text-primary">Monthly Comparison</h2>
          <p className="text-xs text-text-muted">Spending by month</p>
          <div className="mt-4 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--color-text-muted)" }} />
                <YAxis hide />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value, currency), "Spent"]}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                  cursor={{ fill: "var(--color-surface-hover)", radius: 4 }}
                />
                <Bar dataKey="amount" fill="var(--color-primary-400)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pro teaser */}
        <div className="rounded-[var(--radius-card)] border border-dashed border-primary-300 bg-primary-50 p-6 text-center">
          <Lock className="mx-auto mb-2 size-8 text-primary-400" />
          <h3 className="font-heading text-base font-semibold text-primary-700">More Insights with Pro</h3>
          <p className="mt-1 text-sm text-primary-600">
            Anomaly detection, spending forecasts, and Sankey flow diagrams. Coming soon.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
