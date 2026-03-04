import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Download } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SuccessReport } from "@/components/illustrations/SuccessReport";
import {
  calculateSETax,
  calculateFederalIncomeTax,
  calculateMileageDeduction,
  formatCurrency,
} from "@/lib/tax-calc";
import type { TaxProfile } from "@/types/tax";
import type { IncomeEntry } from "@/types/income";
import type { ExpenseEntry } from "@/types/expenses";
import type { MileageEntry } from "@/types/mileage";
import { EXPENSE_CATEGORY_LABELS } from "@/types/expenses";

export const metadata: Metadata = { title: "Year-End Summary" };

export default async function YearEndPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const taxYear = new Date().getFullYear();

  const [
    taxProfileResult,
    incomeResult,
    expenseResult,
    mileageResult,
    sourcesResult,
  ] = await Promise.all([
    supabase.from("tax_profiles").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("income_entries").select("*").eq("user_id", user.id).gte("date", `${taxYear}-01-01`),
    supabase.from("expense_entries").select("*").eq("user_id", user.id).gte("date", `${taxYear}-01-01`),
    supabase.from("mileage_entries").select("*").eq("user_id", user.id).gte("date", `${taxYear}-01-01`),
    supabase.from("income_sources").select("*").eq("user_id", user.id),
  ]);

  const taxProfile = taxProfileResult.data as TaxProfile | null;
  const incomeEntries = incomeResult.data as IncomeEntry[] | null;
  const expenseEntries = expenseResult.data as ExpenseEntry[] | null;
  const mileageEntries = mileageResult.data as MileageEntry[] | null;
  const incomeSources = sourcesResult.data;

  const entries = incomeEntries ?? [];
  const expenses = expenseEntries ?? [];
  const miles = mileageEntries ?? [];
  const sources = incomeSources ?? [];

  const totalGross = entries.reduce((sum, e) => sum + Number(e.amount), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const totalMiles = miles.reduce((sum, e) => sum + Number(e.miles), 0);
  const mileageDeduction = calculateMileageDeduction(totalMiles, taxYear);
  const netIncome = Math.max(0, totalGross - totalExpenses - mileageDeduction);
  const filingStatus = taxProfile?.filing_status ?? "single";
  const w2Income = taxProfile?.w2_income_estimate ?? 0;
  const seTax = calculateSETax(netIncome);
  const federalTax = calculateFederalIncomeTax(netIncome, w2Income, filingStatus, taxYear);
  const totalTax = seTax + federalTax;

  // By source
  const bySource = sources.map(s => ({
    name: s.name,
    total: entries.filter(e => e.source_id === s.id).reduce((sum, e) => sum + Number(e.amount), 0),
  })).filter(s => s.total > 0).sort((a, b) => b.total - a.total);

  // By category
  const byCategory = Object.entries(EXPENSE_CATEGORY_LABELS).map(([cat, label]) => ({
    label,
    total: expenses.filter(e => e.category === cat).reduce((sum, e) => sum + Number(e.amount), 0),
  })).filter(c => c.total > 0).sort((a, b) => b.total - a.total);

  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Year-End Summary</h1>
        <p className="text-sm text-gray-400 mt-0.5">{taxYear} — Schedule C reference</p>
      </div>

      {/* Export */}
      <Card className="flex flex-col sm:flex-row items-center gap-4 mb-6">
        <SuccessReport className="w-20 h-20 shrink-0" />
        <div className="flex-1 text-center sm:text-left">
          <h2 className="font-semibold text-gray-900">Export your {taxYear} report</h2>
          <p className="text-sm text-gray-500 mt-1">Download a formatted PDF summary for your tax preparer or Schedule C reference.</p>
        </div>
        <Link href="/api/export/pdf">
          <Button variant="primary" size="sm">
            <Download size={16} /> Download PDF
          </Button>
        </Link>
      </Card>

      {/* Summary */}
      <div className="space-y-4">
        {/* Income by source */}
        <Card>
          <h2 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FileText size={18} className="text-sage" /> Income by source (Schedule C Line 1)
          </h2>
          <div className="space-y-2">
            {bySource.length === 0 ? (
              <p className="text-sm text-gray-400">No income logged yet.</p>
            ) : (
              bySource.map(s => (
                <div key={s.name} className="flex justify-between text-sm">
                  <span className="text-gray-700">{s.name}</span>
                  <span className="num-income font-semibold">{formatCurrency(s.total)}</span>
                </div>
              ))
            )}
            <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2 mt-2">
              <span className="text-gray-900">Total gross income</span>
              <span className="num-income">{formatCurrency(totalGross)}</span>
            </div>
          </div>
        </Card>

        {/* Expenses by category */}
        <Card>
          <h2 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FileText size={18} className="text-expense" /> Expenses by category (Schedule C Lines 9-27)
          </h2>
          <div className="space-y-2">
            {byCategory.length === 0 ? (
              <p className="text-sm text-gray-400">No expenses logged yet.</p>
            ) : (
              byCategory.map(c => (
                <div key={c.label} className="flex justify-between text-sm">
                  <span className="text-gray-700">{c.label}</span>
                  <span className="num-expense font-semibold">{formatCurrency(c.total)}</span>
                </div>
              ))
            )}
            <div className="flex justify-between text-sm mt-2">
              <span className="text-gray-500">Mileage deduction ({totalMiles.toFixed(1)} mi × IRS rate)</span>
              <span className="num-income font-semibold">{formatCurrency(mileageDeduction)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2 mt-2">
              <span className="text-gray-900">Total deductions</span>
              <span className="num-expense">{formatCurrency(totalExpenses + mileageDeduction)}</span>
            </div>
          </div>
        </Card>

        {/* Tax summary */}
        <Card>
          <h2 className="text-base font-semibold text-gray-900 mb-4">Tax summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-700">Net SE income</span>
              <span className="num font-semibold text-gray-900">{formatCurrency(netIncome)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Self-employment tax (15.3%)</span>
              <span className="num-tax font-semibold">{formatCurrency(seTax)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Estimated federal income tax</span>
              <span className="num-tax font-semibold">{formatCurrency(federalTax)}</span>
            </div>
            <div className="flex justify-between font-bold border-t border-gray-200 pt-2 mt-2">
              <span className="text-gray-900">Estimated total tax liability</span>
              <span className="num-tax text-base">{formatCurrency(totalTax)}</span>
            </div>
          </div>
        </Card>
      </div>

      <p className="text-xs text-gray-400 mt-6 text-center">
        These are estimates only. Consult a qualified tax professional for official tax filing.
      </p>
    </div>
  );
}
