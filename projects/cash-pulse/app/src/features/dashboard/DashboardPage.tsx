import { useLiveQuery } from "dexie-react-hooks";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { db } from "@/db/database.ts";
import { useAppStore } from "@/stores/useAppStore.ts";
import { useUIStore } from "@/stores/useUIStore.ts";
import { getMonthStart, getMonthEnd, getDaysLeftInMonth, getPreviousMonthRange, formatMonthYear, getToday } from "@/lib/format.ts";
import type { BudgetStatus } from "@/types/category.ts";
import { ThermometerGrid } from "./ThermometerGrid.tsx";
import { SpendingSummary } from "./SpendingSummary.tsx";
import { DailyChart } from "./DailyChart.tsx";

export function DashboardPage() {
  const currency = useAppStore((s) => s.currency);
  const openAddTransaction = useUIStore((s) => s.openAddTransaction);

  const monthStart = getMonthStart();
  const monthEnd = getMonthEnd();
  const daysLeft = getDaysLeftInMonth();
  const prevRange = getPreviousMonthRange();

  const categories = useLiveQuery(() => db.categories.orderBy("sortOrder").toArray());
  const transactions = useLiveQuery(() =>
    db.transactions.where("date").between(monthStart, monthEnd, true, true).toArray(),
  );
  const prevTransactions = useLiveQuery(() =>
    db.transactions.where("date").between(prevRange.from, prevRange.to, true, true).toArray(),
  );

  const loading = !categories || !transactions;

  const statuses: BudgetStatus[] = (categories ?? [])
    .filter((c) => c.id !== "income" && c.budget > 0)
    .map((cat) => {
      const spent = (transactions ?? [])
        .filter((t) => t.categoryId === cat.id && t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);
      return {
        categoryId: cat.id,
        categoryName: cat.name,
        icon: cat.icon,
        color: cat.color,
        budget: cat.budget,
        spent,
        remaining: cat.budget - spent,
        percentage: cat.budget > 0 ? (spent / cat.budget) * 100 : 0,
        daysLeft,
      };
    });

  const totalSpent = (transactions ?? [])
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalIncome = (transactions ?? [])
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const previousMonthSpent = (prevTransactions ?? [])
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-sm text-text-secondary">{formatMonthYear(getToday())}</p>
        </div>
        <button
          onClick={openAddTransaction}
          className="hidden items-center gap-2 rounded-[var(--radius-button)] bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700 lg:flex"
        >
          <Plus className="size-4" />
          Add Transaction
        </button>
      </div>

      <div className="mt-6 space-y-6">
        <SpendingSummary
          statuses={statuses}
          totalSpent={totalSpent}
          totalIncome={totalIncome}
          previousMonthSpent={previousMonthSpent}
          currency={currency}
        />

        <div>
          <h2 className="mb-3 font-heading text-base font-semibold text-text-primary">Budget Thermometers</h2>
          <ThermometerGrid statuses={statuses} currency={currency} loading={loading} />
        </div>

        <DailyChart transactions={transactions ?? []} currency={currency} />
      </div>
    </motion.div>
  );
}
