'use client';

import { clsx } from 'clsx';
import type { PayoffResult } from '@/types/strategy';
import { format, addMonths } from 'date-fns';

interface PayoffTimelineProps {
  result: PayoffResult;
}

export function PayoffTimeline({ result }: PayoffTimelineProps) {
  if (result.payoffOrder.length === 0) {
    return <p className="text-sm text-gray-400">No payoff order calculated.</p>;
  }

  const startDate = new Date();

  return (
    <div className="space-y-3">
      {result.payoffOrder.map((debtId, index) => {
        // Find the month this debt is paid off
        const payoffMonth = result.monthlySchedule.find((m) =>
          m.payments.some((p) => p.debtId === debtId && p.isPaidOff)
        );
        const month = payoffMonth?.month ?? 0;
        const debtName = payoffMonth?.payments.find((p) => p.debtId === debtId)?.debtName ?? 'Unknown';
        const payoffDate = format(addMonths(startDate, month), 'MMM yyyy');

        return (
          <div key={debtId} className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <div className={clsx(
                'flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold',
                'bg-emerald-100 text-emerald-700',
              )}>
                {index + 1}
              </div>
              {index < result.payoffOrder.length - 1 && (
                <div className="h-4 w-0.5 bg-gray-200" />
              )}
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">{debtName}</p>
              <p className="text-xs text-gray-500">Paid off in {month} months ({payoffDate})</p>
            </div>
          </div>
        );
      })}

      <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-center">
        <p className="text-sm font-semibold text-emerald-700">
          Debt-Free: {format(addMonths(startDate, result.totalMonths), 'MMMM yyyy')}
        </p>
      </div>
    </div>
  );
}
