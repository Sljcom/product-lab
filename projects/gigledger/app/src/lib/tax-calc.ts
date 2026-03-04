import type { FilingStatus } from "@/types/tax";
import {
  SE_TAX_RATE,
  SE_INCOME_ADJUSTMENT,
  SE_TAX_DEDUCTIBLE_RATE,
  IRS_MILEAGE_RATES,
  STANDARD_DEDUCTIONS,
  FEDERAL_BRACKETS_2026,
} from "./irs-rates";

/**
 * Calculate self-employment (SE) tax
 * Formula: SE Tax = net_se_income * 0.9235 * 0.153
 */
export function calculateSETax(netSeIncome: number): number {
  if (netSeIncome <= 0) return 0;
  const taxableSeIncome = netSeIncome * SE_INCOME_ADJUSTMENT;
  return Math.round(taxableSeIncome * SE_TAX_RATE * 100) / 100;
}

/**
 * Calculate federal income tax estimate
 * Accounts for: SE deduction (50% of SE tax), standard deduction, W-2 income
 */
export function calculateFederalIncomeTax(
  netSeIncome: number,
  w2Income: number,
  filingStatus: FilingStatus,
  taxYear: number
): number {
  if (netSeIncome <= 0 && w2Income <= 0) return 0;

  const seTax = calculateSETax(netSeIncome);
  const seDeduction = Math.round(seTax * SE_TAX_DEDUCTIBLE_RATE * 100) / 100;

  const standardDeduction = STANDARD_DEDUCTIONS[taxYear]?.[filingStatus]
    ?? STANDARD_DEDUCTIONS[2026]?.[filingStatus]
    ?? 15350;

  const totalIncome = netSeIncome + w2Income;
  const agi = totalIncome - seDeduction;
  const taxableIncome = Math.max(0, agi - standardDeduction);

  // Use 2026 brackets as default
  const brackets = FEDERAL_BRACKETS_2026[filingStatus];
  let tax = 0;

  for (const bracket of brackets) {
    if (taxableIncome <= bracket.min) break;
    const amountInBracket = Math.min(taxableIncome, bracket.max) - bracket.min;
    tax += amountInBracket * bracket.rate;
  }

  return Math.round(tax * 100) / 100;
}

/**
 * Calculate mileage deduction based on IRS standard mileage rate
 */
export function calculateMileageDeduction(totalMiles: number, taxYear: number): number {
  const rate = IRS_MILEAGE_RATES[taxYear] ?? IRS_MILEAGE_RATES[2026] ?? 0.70;
  return Math.round(totalMiles * rate * 100) / 100;
}

/**
 * Calculate total quarterly tax estimate
 */
export function calculateQuarterlyEstimate(
  grossIncome: number,
  totalExpenses: number,
  totalMileageDeduction: number,
  w2Income: number,
  filingStatus: FilingStatus,
  taxYear: number
): {
  net_income: number;
  se_tax: number;
  federal_income_tax: number;
  total_owed: number;
} {
  const netIncome = Math.max(0, grossIncome - totalExpenses - totalMileageDeduction);
  const seTax = calculateSETax(netIncome);
  const federalTax = calculateFederalIncomeTax(netIncome, w2Income, filingStatus, taxYear);
  const totalOwed = seTax + federalTax;

  return {
    net_income: netIncome,
    se_tax: seTax,
    federal_income_tax: federalTax,
    total_owed: Math.round(totalOwed * 100) / 100,
  };
}

/**
 * Prorate YTD estimate to get quarterly payment
 * Q1: 25% of annual, Q2: 50%, Q3: 75%, Q4: 100% (minus previous payments)
 */
export function calculateQuarterlyPayment(
  annualTaxEstimate: number,
  quarter: 1 | 2 | 3 | 4
): number {
  const fractions: Record<1 | 2 | 3 | 4, number> = { 1: 0.25, 2: 0.25, 3: 0.25, 4: 0.25 };
  return Math.round(annualTaxEstimate * fractions[quarter] * 100) / 100;
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format currency compact (for small screens)
 */
export function formatCurrencyCompact(amount: number): string {
  if (Math.abs(amount) >= 1000) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(amount);
  }
  return formatCurrency(amount);
}
