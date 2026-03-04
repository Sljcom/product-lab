'use client';

import { CreditCard, GraduationCap, Car, Heart, Banknote, Home, CircleDot, MoreVertical, Trash2, Edit, DollarSign } from 'lucide-react';
import type { DebtWithPayments, DebtType } from '@/types/debt';
import { DEBT_TYPE_CONFIG } from '@/lib/constants';
import { ProgressBar } from '@/components/ui/progress-bar';
import { formatCurrency } from '@/lib/utils';
import { useState } from 'react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  CreditCard, GraduationCap, Car, Heart, Banknote, Home, CircleDot,
};

interface DebtCardProps {
  debt: DebtWithPayments;
  onEdit: (debt: DebtWithPayments) => void;
  onDelete: (debtId: string) => void;
  onLogPayment: (debtId: string) => void;
}

export function DebtCard({ debt, onEdit, onDelete, onLogPayment }: DebtCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const config = DEBT_TYPE_CONFIG[debt.type as DebtType];
  const Icon = ICON_MAP[config.icon] ?? CircleDot;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: `${config.color}20` }}
          >
            <Icon className="h-5 w-5" style={{ color: config.color }} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-semibold text-gray-900">{debt.name}</h3>
            <p className="text-xs text-gray-500">{config.label} · {debt.apr}% APR</p>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            aria-label="Debt options"
          >
            <MoreVertical className="h-5 w-5" />
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 z-20 mt-1 w-40 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                <button
                  onClick={() => { onEdit(debt); setMenuOpen(false); }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Edit className="h-4 w-4" /> Edit
                </button>
                <button
                  onClick={() => { onDelete(debt.id); setMenuOpen(false); }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-gray-500">Remaining</p>
          <p className="text-lg font-bold text-gray-900">{formatCurrency(debt.current_balance)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Min. Payment</p>
          <p className="text-lg font-bold text-gray-900">{formatCurrency(debt.minimum_payment)}/mo</p>
        </div>
      </div>

      <div className="mt-3">
        <ProgressBar
          value={debt.progress_percentage}
          color={debt.is_paid_off ? 'bg-emerald-500' : undefined}
          barStyle={debt.is_paid_off ? undefined : { backgroundColor: config.color }}
          size="sm"
          showLabel
        />
      </div>

      <button
        onClick={() => onLogPayment(debt.id)}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100"
      >
        <DollarSign className="h-4 w-4" /> Log Payment
      </button>
    </div>
  );
}
