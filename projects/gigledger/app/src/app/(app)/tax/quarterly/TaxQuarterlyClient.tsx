"use client";
import Link from "next/link";
import { ExternalLink, AlertTriangle, CheckCircle, Calendar } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  calculateSETax,
  calculateFederalIncomeTax,
  calculateMileageDeduction,
  formatCurrency,
} from "@/lib/tax-calc";
import {
  getQuarterlyDueDates,
  getQuarterDateRange,
  getCurrentQuarter,
} from "@/lib/irs-rates";
import type { TaxProfile } from "@/types/tax";
import type { IncomeEntry } from "@/types/income";
import type { ExpenseEntry } from "@/types/expenses";
import type { MileageEntry } from "@/types/mileage";
import { motion } from "framer-motion";

interface Props {
  taxProfile: TaxProfile | null;
  incomeEntries: IncomeEntry[];
  expenseEntries: ExpenseEntry[];
  mileageEntries: MileageEntry[];
  taxYear: number;
}

export function TaxQuarterlyClient({ taxProfile, incomeEntries, expenseEntries, mileageEntries, taxYear }: Props) {
  const filingStatus = taxProfile?.filing_status ?? "single";
  const w2Income = taxProfile?.w2_income_estimate ?? 0;
  const dueDates = getQuarterlyDueDates(taxYear);
  const currentQ = getCurrentQuarter();
  const today = new Date();

  const quarters = ([1, 2, 3, 4] as const).map((q) => {
    const { start, end } = getQuarterDateRange(q, taxYear);
    const dueDate = dueDates[q];
    const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    const qIncome = incomeEntries
      .filter((e) => { const d = new Date(e.date); return d >= start && d <= end; })
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const qExpenses = expenseEntries
      .filter((e) => { const d = new Date(e.date); return d >= start && d <= end; })
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const qMiles = mileageEntries
      .filter((e) => { const d = new Date(e.date); return d >= start && d <= end; })
      .reduce((sum, e) => sum + Number(e.miles), 0);

    const mileageDeduction = calculateMileageDeduction(qMiles, taxYear);
    const netIncome = Math.max(0, qIncome - qExpenses - mileageDeduction);
    const seTax = calculateSETax(netIncome);
    const federalTax = calculateFederalIncomeTax(netIncome, w2Income / 4, filingStatus, taxYear);
    const totalOwed = seTax + federalTax;

    const isPast = dueDate < today;
    const isDueSoon = !isPast && daysUntilDue <= 14;
    const isCurrentQ = q === currentQ;

    return {
      q,
      start: start.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      end: end.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      dueDate: dueDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      daysUntilDue,
      grossIncome: qIncome,
      expenses: qExpenses,
      mileageDeduction,
      netIncome,
      seTax,
      federalTax,
      totalOwed,
      isPast,
      isDueSoon,
      isCurrentQ,
    };
  });

  const totalAnnualOwed = quarters.reduce((sum, q) => sum + q.totalOwed, 0);

  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Quarterly Taxes</h1>
        <p className="text-sm text-gray-400 mt-0.5">{taxYear} estimates — not official tax advice</p>
      </div>

      {/* No tax profile warning */}
      {!taxProfile && (
        <div className="mb-5 p-4 bg-amber-gig-light border border-amber-gig rounded-xl flex gap-3">
          <AlertTriangle size={18} className="text-amber-gig shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900">Tax profile not set</p>
            <p className="text-xs text-gray-600 mt-0.5">Set your filing status to get accurate estimates.</p>
            <Link href="/settings" className="text-xs text-amber-gig font-medium underline mt-1 inline-block">Set up tax profile</Link>
          </div>
        </div>
      )}

      {/* Annual total */}
      <Card className="mb-5 bg-sage-dark text-white">
        <p className="text-sage-light text-sm mb-1">{taxYear} estimated annual tax liability</p>
        <p className="num text-3xl font-bold text-white">{formatCurrency(totalAnnualOwed)}</p>
        <p className="text-sage-light text-xs mt-2">
          SE tax + estimated federal income tax. Consult a tax professional for official figures.
        </p>
      </Card>

      {/* Quarterly breakdown */}
      <div className="space-y-4">
        {quarters.map((q, i) => (
          <motion.div
            key={q.q}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className={q.isCurrentQ ? "ring-2 ring-sage" : ""}>
              <CardHeader
                title={`Q${q.q} — ${q.start} to ${q.end}`}
                subtitle={`Due: ${q.dueDate}`}
                action={
                  q.isPast ? (
                    <Badge variant="default" size="sm">Past</Badge>
                  ) : q.isDueSoon ? (
                    <Badge variant="warning" size="sm">Due in {q.daysUntilDue}d</Badge>
                  ) : q.isCurrentQ ? (
                    <Badge variant="sage" size="sm">Current</Badge>
                  ) : null
                }
              />

              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-500">Gross income</span>
                  <span className="num-income font-medium">{formatCurrency(q.grossIncome)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Expenses</span>
                  <span className="num-expense font-medium">{formatCurrency(q.expenses)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Mileage deduction</span>
                  <span className="num-income font-medium">{formatCurrency(q.mileageDeduction)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Net SE income</span>
                  <span className="num font-medium text-gray-900">{formatCurrency(q.netIncome)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">SE tax (15.3%)</span>
                  <span className="num-tax font-medium">{formatCurrency(q.seTax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Federal income tax</span>
                  <span className="num-tax font-medium">{formatCurrency(q.federalTax)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div>
                  <p className="text-xs text-gray-400">Estimated quarterly payment</p>
                  <p className="num text-lg font-bold text-gray-900">{formatCurrency(q.totalOwed)}</p>
                </div>
                {!q.isPast && (
                  <a
                    href="https://directpay.irs.gov"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-sage font-medium hover:underline"
                  >
                    Pay at IRS Direct Pay
                    <ExternalLink size={12} />
                  </a>
                )}
                {q.isPast && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <CheckCircle size={14} className="text-sage" />
                    Period closed
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-gray-400 mt-6 text-center max-w-md mx-auto">
        These estimates use simplified tax calculations. Always consult a qualified tax professional for official tax advice.
        GigLedger is not responsible for any tax underpayments or penalties.
      </p>

      {/* Export link */}
      <div className="mt-4 text-center">
        <Link href="/tax/year-end">
          <Button variant="secondary" size="sm">
            <Calendar size={16} />
            Year-end summary &amp; export
          </Button>
        </Link>
      </div>
    </div>
  );
}
