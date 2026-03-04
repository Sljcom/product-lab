import { useState } from "react";
import { Plus, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { ExpenseCard } from "./ExpenseCard";
import { useExpenses, useCreateExpense, calculateBalances } from "./useExpenses";
import { formatCurrency } from "@/core/utils/currency";
import { EXPENSE_CATEGORIES, type ExpenseCategory } from "@/types/expense";
import { useAuth } from "@/core/auth/useAuth";

interface ExpensesTabProps {
  tripId: string;
}

export function ExpensesTab({ tripId }: ExpensesTabProps) {
  const { data: expenses, isLoading } = useExpenses(tripId);
  const createExpense = useCreateExpense();
  const { user } = useAuth();
  const [showAdd, setShowAdd] = useState(false);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("food");

  function handleAdd() {
    if (!description.trim() || !amount || !user) return;
    createExpense.mutate({
      trip_id: tripId,
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      split_between: [user.id],
    });
    setDescription("");
    setAmount("");
    setCategory("food");
    setShowAdd(false);
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner size="sm" />
      </div>
    );
  }

  const total = (expenses ?? []).reduce((sum, e) => sum + e.amount, 0);
  const balances = calculateBalances(expenses ?? []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Total expenses</p>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(total)}</p>
        </div>
        <Button size="sm" onClick={() => setShowAdd(true)}>
          <Plus className="mr-1 h-4 w-4" />
          Add Expense
        </Button>
      </div>

      {balances.length > 0 && (
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
          <h3 className="mb-2 text-sm font-medium text-gray-700">Settlement Summary</h3>
          <div className="space-y-1">
            {balances.map((b, i) => (
              <p key={i} className="text-sm text-gray-600">
                <span className="font-medium">{b.from_user_id.slice(0, 8)}</span> owes{" "}
                <span className="font-medium">{b.to_user_id.slice(0, 8)}</span>{" "}
                <span className="font-semibold text-gray-900">{formatCurrency(b.amount, b.currency)}</span>
              </p>
            ))}
          </div>
        </div>
      )}

      {!expenses || expenses.length === 0 ? (
        <EmptyState
          icon={<DollarSign className="h-12 w-12" />}
          title="No expenses yet"
          description="Track group expenses and settle up easily."
          actionLabel="Add Expense"
          onAction={() => setShowAdd(true)}
        />
      ) : (
        <div className="space-y-2">
          {expenses.map((expense) => (
            <ExpenseCard key={expense.id} expense={expense} />
          ))}
        </div>
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Expense">
        <div className="space-y-4">
          <Input
            label="Description"
            placeholder="e.g., Dinner at the restaurant"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Input
            label="Amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <Select
            label="Category"
            options={EXPENSE_CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
            value={category}
            onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Add Expense</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
