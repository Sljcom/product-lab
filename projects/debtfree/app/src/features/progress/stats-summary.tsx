'use client';

import { ArrowDown } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface StatsSummaryProps {
  totalOriginal: number;
  totalRemaining: number;
  totalInterestSaved: number;
}

export function StatsSummary({ totalOriginal, totalRemaining, totalInterestSaved }: StatsSummaryProps) {
  const totalPaid = totalOriginal - totalRemaining;

  return (
    <div className="rounded-xl bg-gray-50 p-4">
      <h3 className="mb-3 font-semibold text-gray-900">Your Journey</h3>
      <div className="flex items-center gap-4">
        <div className="text-center">
          <p className="text-xs text-gray-500">Started At</p>
          <p className="text-lg font-bold text-gray-400 line-through">{formatCurrency(totalOriginal)}</p>
        </div>
        <ArrowDown className="h-5 w-5 text-emerald-500 rotate-[-90deg]" />
        <div className="text-center">
          <p className="text-xs text-gray-500">Now</p>
          <p className="text-lg font-bold text-emerald-700">{formatCurrency(totalRemaining)}</p>
        </div>
      </div>
      <div className="mt-3 flex gap-4">
        <div>
          <p className="text-xs text-gray-500">Total Paid</p>
          <p className="text-sm font-semibold text-gray-900">{formatCurrency(totalPaid)}</p>
        </div>
        {totalInterestSaved > 0 && (
          <div>
            <p className="text-xs text-gray-500">Interest Saved</p>
            <p className="text-sm font-semibold text-emerald-600">{formatCurrency(totalInterestSaved)}</p>
          </div>
        )}
      </div>
    </div>
  );
}
