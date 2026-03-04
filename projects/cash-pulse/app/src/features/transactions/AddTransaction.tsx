import { useState, useEffect, useCallback } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { toast } from "sonner";
import { db } from "@/db/database.ts";
import { addTransaction, updateTransaction } from "@/db/transactions.ts";
import { useUIStore } from "@/stores/useUIStore.ts";
import { useAppStore } from "@/stores/useAppStore.ts";
import { getCategoryIcon } from "@/lib/categoryIcons.tsx";
import { getCurrencySymbol } from "@/lib/constants.ts";
import { getToday } from "@/lib/format.ts";

export function AddTransaction() {
  const isOpen = useUIStore((s) => s.isAddTransactionOpen);
  const editingId = useUIStore((s) => s.editingTransactionId);
  const close = useUIStore((s) => s.closeAddTransaction);
  const currency = useAppStore((s) => s.currency);

  const categories = useLiveQuery(() => db.categories.orderBy("sortOrder").toArray());
  const editingTransaction = useLiveQuery(
    () => (editingId ? db.transactions.get(editingId) : undefined),
    [editingId],
  );

  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"expense" | "income">("expense");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(getToday());

  // Populate form when editing
  useEffect(() => {
    if (editingTransaction) {
      setAmount(String(editingTransaction.amount));
      setType(editingTransaction.type);
      setCategoryId(editingTransaction.categoryId);
      setDescription(editingTransaction.description);
      setDate(editingTransaction.date);
    } else if (isOpen) {
      setAmount("");
      setType("expense");
      setCategoryId(categories?.[0]?.id ?? "");
      setDescription("");
      setDate(getToday());
    }
  }, [editingTransaction, isOpen, categories]);

  const handleSave = useCallback(async () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast.error("Enter a valid amount");
      return;
    }
    if (!categoryId) {
      toast.error("Select a category");
      return;
    }

    if (editingId) {
      await updateTransaction(editingId, {
        amount: numAmount,
        type,
        categoryId,
        description,
        date,
      });
      toast.success("Transaction updated");
    } else {
      await addTransaction({
        amount: numAmount,
        type,
        categoryId,
        description,
        date,
      });
      toast.success("Transaction added");
    }
    close();
  }, [amount, type, categoryId, description, date, editingId, close]);

  function handleAddAnother() {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;
    if (!categoryId) return;

    addTransaction({ amount: numAmount, type, categoryId, description, date });
    toast.success("Transaction added");
    setAmount("");
    setDescription("");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/30"
            onClick={close}
          />
          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[90vh] overflow-y-auto rounded-t-2xl bg-surface shadow-2xl lg:inset-x-auto lg:bottom-auto lg:left-1/2 lg:top-1/2 lg:max-h-[85vh] lg:w-full lg:max-w-md lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rounded-[var(--radius-card)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h2 className="font-heading text-lg font-semibold text-text-primary">
                {editingId ? "Edit Transaction" : "Add Transaction"}
              </h2>
              <button onClick={close} className="rounded-lg p-1 text-text-muted hover:bg-surface-hover" aria-label="Close">
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-5 p-4">
              {/* Type toggle */}
              <div className="flex gap-2">
                <button
                  onClick={() => setType("expense")}
                  className={clsx(
                    "flex flex-1 items-center justify-center gap-2 rounded-[var(--radius-button)] py-2.5 text-sm font-medium transition-colors",
                    type === "expense"
                      ? "bg-danger-50 text-danger-600 ring-1 ring-danger-500"
                      : "bg-surface-hover text-text-secondary",
                  )}
                >
                  <ArrowUpRight className="size-4" />
                  Expense
                </button>
                <button
                  onClick={() => setType("income")}
                  className={clsx(
                    "flex flex-1 items-center justify-center gap-2 rounded-[var(--radius-button)] py-2.5 text-sm font-medium transition-colors",
                    type === "income"
                      ? "bg-success-50 text-success-600 ring-1 ring-success-500"
                      : "bg-surface-hover text-text-secondary",
                  )}
                >
                  <ArrowDownLeft className="size-4" />
                  Income
                </button>
              </div>

              {/* Amount */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Amount</label>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-2xl text-text-muted">{getCurrencySymbol(currency)}</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    autoFocus
                    className="w-full bg-transparent font-mono text-3xl font-bold text-text-primary placeholder:text-text-muted focus:outline-none"
                  />
                </div>
              </div>

              {/* Category picker */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Category</label>
                <div className="grid grid-cols-4 gap-2">
                  {(categories ?? []).map((cat) => {
                    const Icon = getCategoryIcon(cat.icon);
                    const isSelected = categoryId === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setCategoryId(cat.id)}
                        className={clsx(
                          "relative flex flex-col items-center gap-1 rounded-[var(--radius-input)] border p-2 transition-all",
                          isSelected
                            ? "border-primary-600 bg-primary-50 scale-105"
                            : "border-border hover:bg-surface-hover",
                        )}
                      >
                        <div
                          className="flex size-8 items-center justify-center rounded-lg"
                          style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                        >
                          <Icon className="size-4" />
                        </div>
                        <span className="text-[10px] font-medium text-text-primary">{cat.name.split(" ")[0]}</span>
                        {isSelected && (
                          <div className="absolute -right-0.5 -top-0.5 flex size-3.5 items-center justify-center rounded-full bg-primary-600">
                            <Check className="size-2.5 text-white" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Description (optional)</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g., Coffee at Blue Bottle"
                  className="w-full rounded-[var(--radius-input)] border border-border bg-surface px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600"
                />
              </div>

              {/* Date */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-[var(--radius-input)] border border-border bg-surface px-3 py-2.5 text-sm text-text-primary focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                {!editingId && (
                  <button
                    onClick={handleAddAnother}
                    className="flex-1 rounded-[var(--radius-button)] border border-border py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-hover"
                  >
                    Save & Add Another
                  </button>
                )}
                <button
                  onClick={handleSave}
                  className={clsx(
                    "rounded-[var(--radius-button)] bg-primary-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700",
                    editingId ? "flex-1" : "flex-1",
                  )}
                >
                  {editingId ? "Update" : "Save"}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
