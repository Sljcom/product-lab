'use client';

import { useMemo } from 'react';
import type { Debt } from '@/types/debt';
import { compareStrategies, calculateWithExtra } from '@/lib/calculations';
import { useAppStore } from '@/stores/app-store';

export function useStrategies(debts: Debt[]) {
  const selectedStrategy = useAppStore((s) => s.selectedStrategy);
  const extraPayment = useAppStore((s) => s.extraPayment);

  const comparison = useMemo(
    () => compareStrategies(debts, extraPayment),
    [debts, extraPayment],
  );

  const effectiveStrategy = selectedStrategy === 'minimum' ? 'avalanche' : selectedStrategy;

  const currentResult = useMemo(
    () => calculateWithExtra(debts, effectiveStrategy, extraPayment),
    [debts, effectiveStrategy, extraPayment],
  );

  const baseResult = useMemo(
    () => calculateWithExtra(debts, effectiveStrategy, 0),
    [debts, effectiveStrategy],
  );

  return {
    comparison,
    currentResult,
    baseResult,
    selectedStrategy,
    extraPayment,
  };
}
