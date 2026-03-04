export type StrategyType = 'snowball' | 'avalanche' | 'custom' | 'minimum';

export interface DebtPayment {
  debtId: string;
  debtName: string;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
  isPaidOff: boolean;
}

export interface MonthlyBreakdown {
  month: number;
  date: string;
  payments: DebtPayment[];
  totalPaid: number;
  totalRemaining: number;
  totalInterest: number;
}

export interface PayoffResult {
  strategy: StrategyType;
  totalMonths: number;
  debtFreeDate: string;
  totalPaid: number;
  totalInterest: number;
  interestSaved: number;
  monthlySchedule: MonthlyBreakdown[];
  payoffOrder: string[];
}

export interface StrategyComparison {
  snowball: PayoffResult;
  avalanche: PayoffResult;
  minimum: PayoffResult;
}
