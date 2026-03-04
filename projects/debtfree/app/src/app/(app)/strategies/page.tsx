'use client';

import { useMemo } from 'react';
import { useDebts } from '@/features/debts/use-debts';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { compareStrategies } from '@/lib/calculations';
import { formatCurrency } from '@/lib/utils';
import { useAppStore } from '@/stores/app-store';
import { MAX_EXTRA_PAYMENT } from '@/lib/constants';
import { Snowflake, Zap } from 'lucide-react';
import { clsx } from 'clsx';
import type { PayoffResult } from '@/types/strategy';
import { format, addMonths } from 'date-fns';

export default function StrategiesPage() {
  const { debts, loading } = useDebts();
  const selectedStrategy = useAppStore((s) => s.selectedStrategy);
  const setStrategy = useAppStore((s) => s.setStrategy);
  const extraPayment = useAppStore((s) => s.extraPayment);
  const setExtraPayment = useAppStore((s) => s.setExtraPayment);

  const comparison = useMemo(() => {
    if (debts.length === 0) return null;
    return compareStrategies(debts, extraPayment);
  }, [debts, extraPayment]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
      </div>
    );
  }

  if (debts.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="text-4xl mb-3">📊</div>
        <h1 className="text-xl font-bold text-gray-900">Strategy Comparison</h1>
        <p className="mt-2 text-sm text-gray-500">Add debts on the dashboard to compare payoff strategies.</p>
      </div>
    );
  }

  const strategies: { key: 'snowball' | 'avalanche'; result: PayoffResult | undefined; label: string; desc: string; icon: typeof Snowflake }[] = [
    { key: 'snowball', result: comparison?.snowball, label: 'Snowball', desc: 'Pay smallest balance first for quick wins', icon: Snowflake },
    { key: 'avalanche', result: comparison?.avalanche, label: 'Avalanche', desc: 'Pay highest interest first to save money', icon: Zap },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Strategy Comparison</h1>
        <p className="mt-1 text-sm text-gray-500">Compare snowball vs avalanche to find the best approach.</p>
      </div>

      {/* Strategy cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {strategies.map((s) => {
          if (!s.result) return null;
          const isSelected = selectedStrategy === s.key;
          const Icon = s.icon;
          return (
            <button
              key={s.key}
              onClick={() => setStrategy(s.key)}
              aria-pressed={isSelected}
              className={clsx(
                'rounded-xl border-2 p-5 text-left transition-all',
                isSelected
                  ? 'border-emerald-500 bg-emerald-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300',
              )}
            >
              <div className="flex items-center gap-3">
                <div className={clsx('flex h-10 w-10 items-center justify-center rounded-lg', isSelected ? 'bg-emerald-100' : 'bg-gray-100')}>
                  <Icon className={clsx('h-5 w-5', isSelected ? 'text-emerald-600' : 'text-gray-500')} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{s.label}</h3>
                  <p className="text-xs text-gray-500">{s.desc}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Debt-Free In</p>
                  <p className="text-xl font-bold text-gray-900">{s.result.totalMonths} <span className="text-sm font-normal">mo</span></p>
                  <p className="text-xs text-gray-400">{format(addMonths(new Date(), s.result.totalMonths), 'MMM yyyy')}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Total Interest</p>
                  <p className="text-xl font-bold text-gray-900">{formatCurrency(s.result.totalInterest)}</p>
                </div>
              </div>
              {s.result.interestSaved > 0 && (
                <div className="mt-3 rounded-lg bg-emerald-100 px-3 py-1.5 text-center">
                  <p className="text-xs font-medium text-emerald-700">Save {formatCurrency(s.result.interestSaved)} vs minimum payments</p>
                </div>
              )}
              {isSelected && <p className="mt-3 text-center text-xs font-semibold text-emerald-600">SELECTED</p>}
            </button>
          );
        })}
      </div>

      {/* Extra payment slider */}
      <Card>
        <h3 className="mb-4 font-semibold text-gray-900">Extra Monthly Payment</h3>
        <Slider
          value={extraPayment}
          onChange={setExtraPayment}
          min={0}
          max={MAX_EXTRA_PAYMENT}
          step={25}
          label="Extra per month"
          formatValue={(v) => formatCurrency(v)}
        />
      </Card>

      {/* Minimum-only comparison */}
      {comparison?.minimum && (
        <Card className="bg-red-50 border-red-200">
          <h3 className="font-semibold text-red-800">Minimum Payments Only</h3>
          <p className="mt-1 text-sm text-red-600">
            {comparison.minimum.totalMonths} months · {formatCurrency(comparison.minimum.totalInterest)} in interest
          </p>
        </Card>
      )}
    </div>
  );
}
