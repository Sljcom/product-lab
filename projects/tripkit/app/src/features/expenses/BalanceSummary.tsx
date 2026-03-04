import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { formatCurrency } from "@/core/utils/currency";
import type { Balance } from "@/types/expense";

interface BalanceSummaryProps {
  balances: Balance[];
}

export function BalanceSummary({ balances }: BalanceSummaryProps) {
  if (balances.length === 0) {
    return (
      <Card className="p-4">
        <p className="text-center text-sm text-gray-500">Everyone is settled up!</p>
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <h3 className="mb-3 font-semibold text-gray-900">Settlement Summary</h3>
      <div className="space-y-2">
        {balances.map((balance, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span className="font-medium text-gray-700">
              {balance.from_user_id.slice(0, 8)}
            </span>
            <ArrowRight className="h-4 w-4 text-gray-400" />
            <span className="font-medium text-gray-700">
              {balance.to_user_id.slice(0, 8)}
            </span>
            <span className="ml-auto font-semibold text-red-600">
              {formatCurrency(balance.amount, balance.currency)}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
