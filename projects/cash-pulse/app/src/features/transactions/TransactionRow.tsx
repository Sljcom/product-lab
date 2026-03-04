import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import clsx from "clsx";
import { getCategoryIcon } from "@/lib/categoryIcons.tsx";
import { formatCurrency, formatDate } from "@/lib/format.ts";
import type { Transaction } from "@/types/transaction.ts";
import type { Category } from "@/types/category.ts";
import type { Currency } from "@/types/app.ts";

interface TransactionRowProps {
  transaction: Transaction;
  category: Category | undefined;
  currency: Currency;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TransactionRow({ transaction, category, currency, onEdit, onDelete }: TransactionRowProps) {
  const Icon = getCategoryIcon(category?.icon ?? "Wallet");
  const isExpense = transaction.type === "expense";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      className="group flex items-center gap-3 rounded-[var(--radius-input)] px-3 py-3 transition-colors hover:bg-surface-hover"
    >
      <button
        onClick={() => transaction.id !== undefined && onEdit(transaction.id)}
        className="flex flex-1 items-center gap-3 text-left"
      >
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${category?.color ?? "#94A3B8"}20`, color: category?.color ?? "#94A3B8" }}
        >
          <Icon className="size-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <p className="truncate text-sm font-medium text-text-primary">
              {transaction.description || category?.name || "Transaction"}
            </p>
            <span
              className={clsx(
                "ml-2 shrink-0 font-mono text-sm font-semibold",
                isExpense ? "text-danger-500" : "text-success-500",
              )}
            >
              {isExpense ? "-" : "+"}{formatCurrency(transaction.amount, currency)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-muted">{category?.name ?? "Unknown"}</span>
            <span className="text-xs text-text-muted">{formatDate(transaction.date)}</span>
          </div>
        </div>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (transaction.id !== undefined) onDelete(transaction.id);
        }}
        className="shrink-0 rounded-lg p-1.5 text-text-muted opacity-0 transition-all hover:bg-danger-50 hover:text-danger-500 group-hover:opacity-100"
        aria-label="Delete"
      >
        <Trash2 className="size-4" />
      </button>
    </motion.div>
  );
}
