'use client';

import type { DebtWithPayments } from '@/types/debt';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { useStrategies } from './use-strategies';
import { StrategyComparison } from './strategy-comparison';
import { PayoffTimeline } from './payoff-timeline';
import { useAppStore } from '@/stores/app-store';
import { formatCurrency } from '@/lib/utils';
import { MAX_EXTRA_PAYMENT } from '@/lib/constants';

interface StrategySelectorProps {
  debts: DebtWithPayments[];
}

export function StrategySelector({ debts }: StrategySelectorProps) {
  const { comparison, currentResult, baseResult } = useStrategies(debts);
  const extraPayment = useAppStore((s) => s.extraPayment);
  const setExtraPayment = useAppStore((s) => s.setExtraPayment);

  if (debts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-4xl mb-3">📊</div>
        <h3 className="text-lg font-semibold text-gray-900">Add debts first</h3>
        <p className="mt-1 text-sm text-gray-500">Add your debts on the dashboard to compare payoff strategies.</p>
      </div>
    );
  }

  const monthsSaved = baseResult.totalMonths - currentResult.totalMonths;
  const interestSaved = baseResult.totalInterest - currentResult.totalInterest;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Choose Your Strategy</h2>
        <p className="mt-1 text-sm text-gray-500">Compare snowball vs avalanche to find the best approach for you.</p>
      </div>

      <StrategyComparison
        snowball={comparison.snowball}
        avalanche={comparison.avalanche}
      />

      <Card>
        <h3 className="mb-4 font-semibold text-gray-900">Extra Monthly Payment</h3>
        <Slider
          value={extraPayment}
          onChange={setExtraPayment}
          min={0}
          max={MAX_EXTRA_PAYMENT}
          step={25}
          label="Extra payment per month"
          formatValue={(v) => formatCurrency(v)}
        />
        {extraPayment > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-4 rounded-lg bg-emerald-50 p-4">
            <div>
              <p className="text-xs text-gray-500">Months Saved</p>
              <p className="text-lg font-bold text-emerald-700">{monthsSaved}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Interest Saved</p>
              <p className="text-lg font-bold text-emerald-700">{formatCurrency(interestSaved)}</p>
            </div>
          </div>
        )}
      </Card>

      <Card>
        <h3 className="mb-4 font-semibold text-gray-900">Payoff Order</h3>
        <PayoffTimeline result={currentResult} />
      </Card>
    </div>
  );
}
