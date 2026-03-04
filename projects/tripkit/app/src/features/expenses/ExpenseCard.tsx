import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EXPENSE_CATEGORIES, type Expense } from "@/types/expense";
import { formatCurrency } from "@/core/utils/currency";

interface ExpenseCardProps {
  expense: Expense;
}

export function ExpenseCard({ expense }: ExpenseCardProps) {
  const category = EXPENSE_CATEGORIES.find((c) => c.value === expense.category);

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium text-gray-900">{expense.description}</h4>
          <Badge>{category?.label ?? "Other"}</Badge>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-gray-900">
            {formatCurrency(expense.amount, expense.currency)}
          </p>
        </div>
      </div>
    </Card>
  );
}
