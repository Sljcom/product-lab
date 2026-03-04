import { useLiveQuery } from "dexie-react-hooks";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, X } from "lucide-react";
import { toast } from "sonner";
import clsx from "clsx";
import { db } from "@/db/database.ts";
import { deleteTransaction } from "@/db/transactions.ts";
import { useAppStore } from "@/stores/useAppStore.ts";
import { useUIStore } from "@/stores/useUIStore.ts";
import { EmptyState } from "@/components/EmptyState.tsx";
import { EmptyWallet } from "@/illustrations/EmptyWallet.tsx";
import { TransactionRow } from "./TransactionRow.tsx";

export function TransactionsPage() {
  const currency = useAppStore((s) => s.currency);
  const {
    searchQuery, setSearchQuery,
    selectedCategoryFilter, setCategoryFilter,
    editTransaction,
  } = useUIStore();

  const allTransactions = useLiveQuery(() => db.transactions.orderBy("date").reverse().toArray());
  const categories = useLiveQuery(() => db.categories.toArray());

  const catMap = new Map((categories ?? []).map((c) => [c.id, c]));

  const filtered = (allTransactions ?? []).filter((t) => {
    if (selectedCategoryFilter && t.categoryId !== selectedCategoryFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchDesc = t.description.toLowerCase().includes(q);
      const matchCat = catMap.get(t.categoryId)?.name.toLowerCase().includes(q) ?? false;
      if (!matchDesc && !matchCat) return false;
    }
    return true;
  });

  async function handleDelete(id: number) {
    await deleteTransaction(id);
    toast.success("Transaction deleted");
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <h1 className="font-heading text-2xl font-bold text-text-primary">Transactions</h1>

      {/* Filters */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search transactions..."
            className="w-full rounded-[var(--radius-input)] border border-border bg-surface py-2.5 pl-10 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setCategoryFilter(null)}
            className={clsx(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
              !selectedCategoryFilter
                ? "border-primary-600 bg-primary-50 text-primary-600"
                : "border-border text-text-secondary hover:bg-surface-hover",
            )}
          >
            <Filter className="mr-1 inline size-3" />
            All
          </button>
          {(categories ?? []).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(selectedCategoryFilter === cat.id ? null : cat.id)}
              className={clsx(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                selectedCategoryFilter === cat.id
                  ? "border-primary-600 bg-primary-50 text-primary-600"
                  : "border-border text-text-secondary hover:bg-surface-hover",
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction list */}
      <div className="mt-4 rounded-[var(--radius-card)] bg-surface shadow-sm ring-1 ring-border">
        {filtered.length === 0 ? (
          <EmptyState
            icon={<EmptyWallet className="size-24" />}
            title="No transactions yet"
            description="Add your first transaction to start tracking your spending."
          />
        ) : (
          <div className="divide-y divide-border">
            <AnimatePresence>
              {filtered.map((t) => (
                <TransactionRow
                  key={t.id}
                  transaction={t}
                  category={catMap.get(t.categoryId)}
                  currency={currency}
                  onEdit={editTransaction}
                  onDelete={handleDelete}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <p className="mt-3 text-center text-xs text-text-muted">
        {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
        {allTransactions && filtered.length !== allTransactions.length && ` (filtered from ${allTransactions.length})`}
      </p>
    </motion.div>
  );
}
