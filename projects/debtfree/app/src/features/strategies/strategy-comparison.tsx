'use client';

import { clsx } from 'clsx';
import { Snowflake, Zap } from 'lucide-react';
import type { PayoffResult } from '@/types/strategy';
import { formatCurrency } from '@/lib/utils';
import { useAppStore } from '@/stores/app-store';

interface StrategyComparisonProps {
  snowball: PayoffResult;
  avalanche: PayoffResult;
}

export function StrategyComparison({ snowball, avalanche }: StrategyComparisonProps) {
  const selectedStrategy = useAppStore((s) => s.selectedStrategy);
  const setStrategy = useAppStore((s) => s.setStrategy);

  const strategies = [
    {
      key: 'snowball' as const,
      label: 'Snowball',
      description: 'Pay smallest balance first for quick wins',
      icon: Snowflake,
      result: snowball,
      color: 'blue',
    },
    {
      key: 'avalanche' as const,
      label: 'Avalanche',
      description: 'Pay highest interest first to save money',
      icon: Zap,
      result: avalanche,
      color: 'amber',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {strategies.map(({ key, label, description, icon: Icon, result }) => {
        const isSelected = selectedStrategy === key;
        return (
          <button
            key={key}
            onClick={() => setStrategy(key)}
            aria-pressed={isSelected}
            className={clsx(
              'rounded-xl border-2 p-4 text-left transition-all sm:p-6',
              isSelected
                ? 'border-emerald-500 bg-emerald-50 shadow-md'
                : 'border-gray-200 bg-white hover:border-gray-300',
            )}
          >
            <div className="flex items-center gap-3">
              <div className={clsx(
                'flex h-10 w-10 items-center justify-center rounded-lg',
                isSelected ? 'bg-emerald-100' : 'bg-gray-100',
              )}>
                <Icon className={clsx('h-5 w-5', isSelected ? 'text-emerald-600' : 'text-gray-500')} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{label}</h3>
                <p className="text-xs text-gray-500">{description}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">Debt-Free In</p>
                <p className="text-xl font-bold text-gray-900">{result.totalMonths} <span className="text-sm font-normal">mo</span></p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Interest</p>
                <p className="text-xl font-bold text-gray-900">{formatCurrency(result.totalInterest)}</p>
              </div>
            </div>

            {result.interestSaved > 0 && (
              <div className="mt-3 rounded-lg bg-emerald-100 px-3 py-1.5 text-center">
                <p className="text-xs font-medium text-emerald-700">
                  Save {formatCurrency(result.interestSaved)} vs minimum payments
                </p>
              </div>
            )}

            {isSelected && (
              <div className="mt-3 text-center text-xs font-semibold text-emerald-600">
                SELECTED
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
