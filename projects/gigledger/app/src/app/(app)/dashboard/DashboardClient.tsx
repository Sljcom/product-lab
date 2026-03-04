"use client";
import Link from "next/link";
import { TrendingUp, Receipt, Car, Calculator, Plus, AlertTriangle } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { OweOMeter } from "@/features/dashboard/OweOMeter";
import { EmptyDashboard } from "@/components/illustrations/EmptyDashboard";
import {
  calculateSETax,
  calculateFederalIncomeTax,
  calculateMileageDeduction,
  formatCurrency,
} from "@/lib/tax-calc";
import { getQuarterDateRange } from "@/lib/irs-rates";
import type { TaxProfile } from "@/types/tax";
import type { IncomeSource, IncomeEntry } from "@/types/income";
import type { ExpenseEntry } from "@/types/expenses";
import type { MileageEntry } from "@/types/mileage";
import { motion } from "framer-motion";

interface DashboardClientProps {
  taxProfile: TaxProfile | null;
  incomeSources: IncomeSource[];
  incomeEntries: IncomeEntry[];
  expenseEntries: ExpenseEntry[];
  mileageEntries: MileageEntry[];
  taxYear: number;
}

export function DashboardClient({
  taxProfile,
  incomeSources,
  incomeEntries,
  expenseEntries,
  mileageEntries,
  taxYear,
}: DashboardClientProps) {
  // Calculate YTD totals
  const totalGrossIncome = incomeEntries.reduce((sum, e) => sum + Number(e.amount), 0);
  const totalExpenses = expenseEntries.reduce((sum, e) => sum + Number(e.amount), 0);
  const totalMiles = mileageEntries.reduce((sum, e) => sum + Number(e.miles), 0);
  const mileageDeduction = calculateMileageDeduction(totalMiles, taxYear);
  const netIncome = Math.max(0, totalGrossIncome - totalExpenses - mileageDeduction);

  const filingStatus = taxProfile?.filing_status ?? "single";
  const w2Income = taxProfile?.w2_income_estimate ?? 0;

  const seTax = calculateSETax(netIncome);
  const federalTax = calculateFederalIncomeTax(netIncome, w2Income, filingStatus, taxYear);
  const totalTaxOwed = seTax + federalTax;
  const quarterlyTarget = totalTaxOwed / 4;

  // Current quarter income
  const currentQ = Math.ceil((new Date().getMonth() + 1) / 3) as 1 | 2 | 3 | 4;
  const { start, end } = getQuarterDateRange(currentQ, taxYear);
  const qIncome = incomeEntries
    .filter((e) => {
      const d = new Date(e.date);
      return d >= start && d <= end;
    })
    .reduce((sum, e) => sum + Number(e.amount), 0);

  const hasData = totalGrossIncome > 0;

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-400 mt-0.5">{taxYear} year to date</p>
        </div>
        <Link href="/income">
          <Button variant="primary" size="sm">
            <Plus size={16} />
            Log income
          </Button>
        </Link>
      </div>

      {/* Tax profile missing warning */}
      {!taxProfile && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-4 bg-amber-gig-light border border-amber-gig rounded-xl flex items-start gap-3"
        >
          <AlertTriangle size={18} className="text-amber-gig shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900">Set up your tax profile</p>
            <p className="text-xs text-gray-600 mt-0.5">
              Your filing status and estimated W-2 income are needed for accurate tax calculations.
            </p>
            <Link href="/settings" className="text-xs text-amber-gig font-medium underline mt-1 inline-block">
              Set up now
            </Link>
          </div>
        </motion.div>
      )}

      {!hasData ? (
        /* Empty state */
        <div className="flex flex-col items-center text-center py-12">
          <EmptyDashboard className="w-64 h-48 mb-6" />
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Start tracking your income</h2>
          <p className="text-gray-500 text-sm max-w-xs mb-6">
            Add your first income entry to see your tax estimates, mileage deductions, and earnings summary.
          </p>
          <Link href="/income">
            <Button variant="primary">
              <Plus size={16} />
              Add first income
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {/* Owe-O-Meter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="flex flex-col items-center p-6">
              <OweOMeter
                estimatedOwed={totalTaxOwed}
                quarterlyTarget={quarterlyTarget}
                taxYear={taxYear}
              />
            </Card>
          </motion.div>

          {/* Summary cards */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4 content-start">
            {/* Gross income */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <Card>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={16} className="text-income" />
                  <span className="text-xs text-gray-500">YTD Gross Income</span>
                </div>
                <p className="num-income text-xl font-bold">{formatCurrency(totalGrossIncome)}</p>
                <p className="text-xs text-gray-400 mt-1">Q{currentQ}: {formatCurrency(qIncome)}</p>
              </Card>
            </motion.div>

            {/* Expenses */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card>
                <div className="flex items-center gap-2 mb-2">
                  <Receipt size={16} className="text-expense" />
                  <span className="text-xs text-gray-500">YTD Expenses</span>
                </div>
                <p className="num-expense text-xl font-bold">{formatCurrency(totalExpenses)}</p>
                <p className="text-xs text-gray-400 mt-1">Mileage: {formatCurrency(mileageDeduction)}</p>
              </Card>
            </motion.div>

            {/* Net income */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <Card>
                <div className="flex items-center gap-2 mb-2">
                  <Calculator size={16} className="text-taxwarn" />
                  <span className="text-xs text-gray-500">Net SE Income</span>
                </div>
                <p className="num text-xl font-bold text-gray-900">{formatCurrency(netIncome)}</p>
                <p className="text-xs text-gray-400 mt-1">After expenses &amp; mileage</p>
              </Card>
            </motion.div>

            {/* Mileage */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card>
                <div className="flex items-center gap-2 mb-2">
                  <Car size={16} className="text-sage" />
                  <span className="text-xs text-gray-500">YTD Mileage</span>
                </div>
                <p className="num text-xl font-bold text-gray-900">{totalMiles.toFixed(1)} mi</p>
                <p className="text-xs text-gray-400 mt-1">{formatCurrency(mileageDeduction)} deduction</p>
              </Card>
            </motion.div>
          </div>

          {/* Income sources quick view */}
          {incomeSources.length > 0 && (
            <motion.div
              className="md:col-span-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <Card>
                <CardHeader
                  title="Income sources"
                  action={
                    <Link href="/income">
                      <Button variant="ghost" size="sm">View all</Button>
                    </Link>
                  }
                />
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {incomeSources.slice(0, 6).map((source) => {
                    const sourceTotal = incomeEntries
                      .filter((e) => e.source_id === source.id)
                      .reduce((sum, e) => sum + Number(e.amount), 0);
                    return (
                      <div key={source.id} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{source.name}</p>
                          <Badge variant="default" size="sm">{source.source_type}</Badge>
                        </div>
                        <p className="num-income text-sm font-semibold">{formatCurrency(sourceTotal)}</p>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
