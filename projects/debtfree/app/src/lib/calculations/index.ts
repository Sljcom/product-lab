import type { Debt } from '@/types/debt';
import type { PayoffResult, StrategyComparison } from '@/types/strategy';
import type { DebtInput } from './types';
import {
  calculateSnowball as snowballEngine,
  calculateAvalanche as avalancheEngine,
  calculateCustom as customEngine,
  calculateMinimumOnly as minimumEngine,
} from './engine';

export type { DebtInput } from './types';

function toDebtInput(debt: Debt): DebtInput {
  return {
    id: debt.id,
    name: debt.name,
    balance: debt.current_balance,
    apr: debt.apr,
    minimumPayment: debt.minimum_payment,
    priorityOrder: debt.priority_order,
  };
}

function toInputs(debts: Debt[]): DebtInput[] {
  return debts
    .filter((d) => !d.is_paid_off && d.current_balance > 0)
    .map(toDebtInput);
}

export function calculateSnowball(debts: Debt[], extraMonthly: number = 0): PayoffResult {
  return snowballEngine(toInputs(debts), extraMonthly);
}

export function calculateAvalanche(debts: Debt[], extraMonthly: number = 0): PayoffResult {
  return avalancheEngine(toInputs(debts), extraMonthly);
}

export function calculateCustomPriority(debts: Debt[], extraMonthly: number = 0): PayoffResult {
  return customEngine(toInputs(debts), extraMonthly);
}

export function calculateMinimumOnly(debts: Debt[]): PayoffResult {
  return minimumEngine(toInputs(debts));
}

export function compareStrategies(debts: Debt[], extraMonthly: number = 0): StrategyComparison {
  const snowball = calculateSnowball(debts, extraMonthly);
  const avalanche = calculateAvalanche(debts, extraMonthly);
  const minimum = calculateMinimumOnly(debts);

  snowball.interestSaved = minimum.totalInterest - snowball.totalInterest;
  avalanche.interestSaved = minimum.totalInterest - avalanche.totalInterest;

  return { snowball, avalanche, minimum };
}

export function calculateWithExtra(
  debts: Debt[],
  strategy: 'snowball' | 'avalanche' | 'custom',
  extraMonthly: number,
): PayoffResult {
  switch (strategy) {
    case 'snowball':
      return calculateSnowball(debts, extraMonthly);
    case 'avalanche':
      return calculateAvalanche(debts, extraMonthly);
    case 'custom':
      return calculateCustomPriority(debts, extraMonthly);
  }
}
