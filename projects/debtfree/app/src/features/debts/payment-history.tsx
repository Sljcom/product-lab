'use client';

import type { Payment } from '@/types/debt';
import { formatCurrency, formatDate } from '@/lib/utils';

interface PaymentHistoryProps {
  payments: Payment[];
}

export function PaymentHistory({ payments }: PaymentHistoryProps) {
  if (payments.length === 0) {
    return <p className="py-4 text-center text-sm text-gray-400">No payments logged yet.</p>;
  }

  const sorted = [...payments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-2">
      {sorted.map((payment) => (
        <div key={payment.id} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
          <div>
            <p className="text-sm font-medium text-gray-900">{formatCurrency(payment.amount)}</p>
            <p className="text-xs text-gray-500">{formatDate(payment.date)}</p>
          </div>
          {payment.notes && (
            <p className="text-xs text-gray-400">{payment.notes}</p>
          )}
        </div>
      ))}
    </div>
  );
}
