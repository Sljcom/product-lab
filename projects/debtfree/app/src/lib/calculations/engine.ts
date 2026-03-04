import { addMonths, format } from 'date-fns';
import type { DebtInput } from './types';
import type { PayoffResult, MonthlyBreakdown, DebtPayment, StrategyType } from '@/types/strategy';

const MAX_MONTHS = 600;

function sortSnowball(debts: DebtInput[]): DebtInput[] {
  return [...debts].sort((a, b) => a.balance - b.balance);
}

function sortAvalanche(debts: DebtInput[]): DebtInput[] {
  return [...debts].sort((a, b) => b.apr - a.apr);
}

function sortCustom(debts: DebtInput[]): DebtInput[] {
  return [...debts].sort((a, b) => (a.priorityOrder ?? 999) - (b.priorityOrder ?? 999));
}

function calculatePayoff(
  debts: DebtInput[],
  extraMonthly: number,
  strategy: StrategyType,
  sortFn: (debts: DebtInput[]) => DebtInput[],
): PayoffResult {
  if (debts.length === 0) {
    return {
      strategy,
      totalMonths: 0,
      totalInterest: 0,
      totalPaid: 0,
      interestSaved: 0,
      debtFreeDate: format(new Date(), 'yyyy-MM-dd'),
      monthlySchedule: [],
      payoffOrder: [],
    };
  }

  const balances = new Map<string, number>();
  debts.forEach((d) => balances.set(d.id, d.balance));

  const totalMinimumPayments = debts.reduce((sum, d) => sum + d.minimumPayment, 0);
  const prioritized = sortFn(debts);
  const schedule: MonthlyBreakdown[] = [];
  const payoffOrder: string[] = [];
  let totalInterest = 0;
  let totalPaid = 0;
  const startDate = new Date();
  let month = 0;

  while (month < MAX_MONTHS) {
    const activeDebts = debts.filter((d) => (balances.get(d.id) ?? 0) > 0);
    if (activeDebts.length === 0) break;

    month++;
    const monthDate = format(addMonths(startDate, month), 'yyyy-MM-dd');
    const payments: DebtPayment[] = [];
    let monthTotalPaid = 0;
    let monthTotalInterest = 0;

    // Calculate freed-up payments from paid-off debts
    const freedPayments = totalMinimumPayments - activeDebts.reduce((sum, d) => sum + d.minimumPayment, 0);
    let extraLeft = strategy === 'minimum' ? 0 : extraMonthly + freedPayments;

    // Step 1: Apply interest and minimum payments
    for (const debt of activeDebts) {
      const balance = balances.get(debt.id) ?? 0;
      const monthlyRate = debt.apr / 100 / 12;
      const interest = balance * monthlyRate;

      const minPayment = Math.min(debt.minimumPayment, balance + interest);
      const principal = Math.max(0, minPayment - interest);
      const newBalance = Math.max(0, balance + interest - minPayment);

      balances.set(debt.id, newBalance);
      totalInterest += interest;
      totalPaid += minPayment;
      monthTotalPaid += minPayment;
      monthTotalInterest += interest;

      payments.push({
        debtId: debt.id,
        debtName: debt.name,
        payment: minPayment,
        principal,
        interest,
        remainingBalance: newBalance,
        isPaidOff: false,
      });
    }

    // Step 2: Distribute extra payment to priority debts
    if (extraLeft > 0) {
      const activePrioritized = prioritized.filter((d) => (balances.get(d.id) ?? 0) > 0);

      for (const debt of activePrioritized) {
        if (extraLeft <= 0) break;
        const balance = balances.get(debt.id) ?? 0;
        if (balance <= 0) continue;

        const extraPayment = Math.min(extraLeft, balance);
        balances.set(debt.id, balance - extraPayment);
        extraLeft -= extraPayment;
        totalPaid += extraPayment;
        monthTotalPaid += extraPayment;

        const paymentRecord = payments.find((p) => p.debtId === debt.id);
        if (paymentRecord) {
          paymentRecord.payment += extraPayment;
          paymentRecord.principal += extraPayment;
          paymentRecord.remainingBalance = balances.get(debt.id) ?? 0;
        }
      }
    }

    // Mark paid-off debts
    for (const payment of payments) {
      const balance = balances.get(payment.debtId) ?? 0;
      if (balance <= 0.01) {
        payment.isPaidOff = true;
        payment.remainingBalance = 0;
        balances.set(payment.debtId, 0);
        if (!payoffOrder.includes(payment.debtId)) {
          payoffOrder.push(payment.debtId);
        }
      }
    }

    const totalRemaining = Array.from(balances.values()).reduce((sum, b) => sum + b, 0);

    schedule.push({
      month,
      date: monthDate,
      payments,
      totalPaid: monthTotalPaid,
      totalRemaining,
      totalInterest: monthTotalInterest,
    });
  }

  return {
    strategy,
    totalMonths: month,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPaid: Math.round(totalPaid * 100) / 100,
    interestSaved: 0,
    debtFreeDate: format(addMonths(startDate, month), 'yyyy-MM-dd'),
    monthlySchedule: schedule,
    payoffOrder,
  };
}

export function calculateSnowball(debts: DebtInput[], extraMonthly: number): PayoffResult {
  return calculatePayoff(debts, extraMonthly, 'snowball', sortSnowball);
}

export function calculateAvalanche(debts: DebtInput[], extraMonthly: number): PayoffResult {
  return calculatePayoff(debts, extraMonthly, 'avalanche', sortAvalanche);
}

export function calculateCustom(debts: DebtInput[], extraMonthly: number): PayoffResult {
  return calculatePayoff(debts, extraMonthly, 'custom', sortCustom);
}

export function calculateMinimumOnly(debts: DebtInput[]): PayoffResult {
  return calculatePayoff(debts, 0, 'minimum', sortSnowball);
}

export function compareStrategies(
  debts: DebtInput[],
  extraMonthly: number,
): { snowball: PayoffResult; avalanche: PayoffResult; minimum: PayoffResult } {
  const minimum = calculateMinimumOnly(debts);
  const snowball = calculateSnowball(debts, extraMonthly);
  const avalanche = calculateAvalanche(debts, extraMonthly);

  // Calculate interest saved compared to minimum-only payments
  snowball.interestSaved = Math.max(0, minimum.totalInterest - snowball.totalInterest);
  avalanche.interestSaved = Math.max(0, minimum.totalInterest - avalanche.totalInterest);

  return { snowball, avalanche, minimum };
}
