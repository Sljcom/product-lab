'use client';

import { TrendingDown, Calendar, DollarSign, Target } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { DebtWithPayments } from '@/types/debt';
import type { PayoffResult } from '@/types/strategy';
import { formatCurrency } from '@/lib/utils';
import { format, differenceInDays } from 'date-fns';

interface ProgressDashboardProps {
  debts: DebtWithPayments[];
  payoffResult: PayoffResult | null;
}

export function ProgressDashboard({ debts, payoffResult }: ProgressDashboardProps) {
  const totalOriginal = debts.reduce((sum, d) => sum + d.original_balance, 0);
  const totalRemaining = debts.reduce((sum, d) => sum + d.current_balance, 0);
  const totalPaid = totalOriginal - totalRemaining;
  const progressPercent = totalOriginal > 0 ? (totalPaid / totalOriginal) * 100 : 0;
  const debtFreeDate = payoffResult ? new Date(payoffResult.debtFreeDate) : null;
  const daysUntilFree = debtFreeDate ? differenceInDays(debtFreeDate, new Date()) : null;

  const stats = [
    {
      label: 'Total Remaining',
      value: formatCurrency(totalRemaining),
      icon: DollarSign,
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
    {
      label: 'Total Paid Off',
      value: formatCurrency(totalPaid),
      icon: TrendingDown,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Progress',
      value: `${Math.round(progressPercent)}%`,
      icon: Target,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Debt-Free Date',
      value: debtFreeDate ? format(debtFreeDate, 'MMM yyyy') : '—',
      icon: Calendar,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      subtitle: daysUntilFree !== null
        ? daysUntilFree > 0
          ? `${daysUntilFree} days away`
          : 'You made it!'
        : undefined,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} padding="sm">
          <div className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${stat.bg}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </div>
          <p className="mt-2 text-xs text-gray-500">{stat.label}</p>
          <p className="text-lg font-bold text-gray-900">{stat.value}</p>
          {stat.subtitle && <p className="text-xs text-gray-400">{stat.subtitle}</p>}
        </Card>
      ))}
    </div>
  );
}
