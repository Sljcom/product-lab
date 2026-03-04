'use client';

import { Plus } from 'lucide-react';
import type { DebtWithPayments } from '@/types/debt';
import { DebtCard } from './debt-card';
import { Button } from '@/components/ui/button';

interface DebtListProps {
  debts: DebtWithPayments[];
  onAddDebt: () => void;
  onEditDebt: (debt: DebtWithPayments) => void;
  onDeleteDebt: (debtId: string) => void;
  onLogPayment: (debtId: string) => void;
}

export function DebtList({ debts, onAddDebt, onEditDebt, onDeleteDebt, onLogPayment }: DebtListProps) {
  if (debts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 text-center">
        <div className="mb-3 text-4xl">&#127956;&#65039;</div>
        <h3 className="text-lg font-semibold text-gray-900">No debts yet</h3>
        <p className="mt-1 text-sm text-gray-500">Add your first debt to start your journey to financial freedom.</p>
        <Button onClick={onAddDebt} className="mt-4" size="lg">
          <Plus className="mr-2 h-4 w-4" /> Add Your First Debt
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Your Debts ({debts.length})</h2>
        <Button onClick={onAddDebt} size="sm">
          <Plus className="mr-1 h-4 w-4" /> Add Debt
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {debts.map((debt) => (
          <DebtCard
            key={debt.id}
            debt={debt}
            onEdit={onEditDebt}
            onDelete={onDeleteDebt}
            onLogPayment={onLogPayment}
          />
        ))}
      </div>
    </div>
  );
}
