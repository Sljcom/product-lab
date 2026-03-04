import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  calculateSETax,
  calculateFederalIncomeTax,
  calculateMileageDeduction,
  formatCurrency,
} from "@/lib/tax-calc";
import { EXPENSE_CATEGORY_LABELS } from "@/types/expenses";
import type { ExpenseCategory } from "@/types/expenses";
import type { FilingStatus } from "@/types/tax";

// Simple HTML-based PDF export (no external deps needed)
// For proper PDF, use @react-pdf/renderer in production
export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const taxYear = new Date().getFullYear();

  const [
    { data: taxProfile },
    { data: incomeSources },
    { data: incomeEntries },
    { data: expenseEntries },
    { data: mileageEntries },
  ] = await Promise.all([
    supabase.from("tax_profiles").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("income_sources").select("*").eq("user_id", user.id),
    supabase.from("income_entries").select("*").eq("user_id", user.id).gte("date", `${taxYear}-01-01`).order("date"),
    supabase.from("expense_entries").select("*").eq("user_id", user.id).gte("date", `${taxYear}-01-01`).order("date"),
    supabase.from("mileage_entries").select("*").eq("user_id", user.id).gte("date", `${taxYear}-01-01`).order("date"),
  ]);

  const entries = incomeEntries ?? [];
  const expenses = expenseEntries ?? [];
  const miles = mileageEntries ?? [];
  const sources = incomeSources ?? [];

  const totalGross = entries.reduce((sum, e) => sum + Number(e.amount), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const totalMiles = miles.reduce((sum, e) => sum + Number(e.miles), 0);
  const mileageDeduction = calculateMileageDeduction(totalMiles, taxYear);
  const netIncome = Math.max(0, totalGross - totalExpenses - mileageDeduction);
  const filingStatus = (taxProfile?.filing_status ?? "single") as FilingStatus;
  const w2Income = taxProfile?.w2_income_estimate ?? 0;
  const seTax = calculateSETax(netIncome);
  const federalTax = calculateFederalIncomeTax(netIncome, Number(w2Income), filingStatus, taxYear);
  const totalTax = seTax + federalTax;

  // Income by source
  const incomeBySource = sources.map(s => ({
    name: s.name,
    total: entries.filter(e => e.source_id === s.id).reduce((sum, e) => sum + Number(e.amount), 0),
  })).filter(s => s.total > 0);

  // Expenses by category
  const expenseByCategory = Object.entries(EXPENSE_CATEGORY_LABELS).map(([cat, label]) => ({
    label,
    total: expenses.filter(e => e.category === cat).reduce((sum, e) => sum + Number(e.amount), 0),
  })).filter(c => c.total > 0);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>GigLedger Annual Report ${taxYear}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-size: 14px; color: #1A1A1A; max-width: 700px; margin: 0 auto; padding: 40px 20px; }
    h1 { font-size: 22px; color: #1E5C41; margin-bottom: 4px; }
    .subtitle { color: #9B9B9B; font-size: 12px; margin-bottom: 32px; }
    h2 { font-size: 14px; font-weight: 600; color: #3D3D3D; margin-top: 28px; margin-bottom: 12px; border-bottom: 1px solid #E8E8E8; padding-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 6px 0; font-size: 13px; }
    td:last-child { text-align: right; font-family: 'Courier New', monospace; }
    .income { color: #27AE60; }
    .expense { color: #E74C3C; }
    .tax { color: #F39C12; }
    .total-row td { font-weight: 700; border-top: 1px solid #E8E8E8; padding-top: 10px; margin-top: 8px; }
    .summary { background: #F0F9F4; border-radius: 8px; padding: 16px; margin-top: 24px; }
    .summary td { padding: 4px 0; }
    .disclaimer { font-size: 11px; color: #9B9B9B; margin-top: 40px; border-top: 1px solid #E8E8E8; padding-top: 16px; }
    .logo { font-weight: 700; font-size: 18px; color: #1A1A1A; }
    .logo span { color: #3D9A73; }
  </style>
</head>
<body>
  <div class="logo">Gig<span>Ledger</span></div>
  <h1>Annual Income Report — ${taxYear}</h1>
  <div class="subtitle">Generated: ${new Date().toLocaleDateString("en-US", { dateStyle: "long" })} · ${user.email}</div>

  <h2>Income by Source (Schedule C Line 1)</h2>
  <table>
    ${incomeBySource.map(s => `<tr><td>${s.name}</td><td class="income">${formatCurrency(s.total)}</td></tr>`).join("")}
    <tr class="total-row"><td>Total Gross Income</td><td class="income">${formatCurrency(totalGross)}</td></tr>
  </table>

  <h2>Deductions &amp; Expenses (Schedule C Lines 9-27)</h2>
  <table>
    ${expenseByCategory.map(c => `<tr><td>${c.label}</td><td class="expense">${formatCurrency(c.total)}</td></tr>`).join("")}
    <tr><td>Mileage Deduction (${totalMiles.toFixed(1)} miles)</td><td class="income">${formatCurrency(mileageDeduction)}</td></tr>
    <tr class="total-row"><td>Total Deductions</td><td class="expense">${formatCurrency(totalExpenses + mileageDeduction)}</td></tr>
  </table>

  <div class="summary">
    <h2 style="margin-top:0; border:none; padding:0; margin-bottom:12px;">Tax Summary</h2>
    <table>
      <tr><td>Net SE Income</td><td><strong>${formatCurrency(netIncome)}</strong></td></tr>
      <tr><td>Self-Employment Tax (15.3%)</td><td class="tax">${formatCurrency(seTax)}</td></tr>
      <tr><td>Estimated Federal Income Tax</td><td class="tax">${formatCurrency(federalTax)}</td></tr>
      <tr class="total-row"><td>Estimated Total Tax Liability</td><td class="tax">${formatCurrency(totalTax)}</td></tr>
    </table>
  </div>

  <p class="disclaimer">
    This report is for informational purposes only and is not official tax advice. Tax estimates use simplified calculations
    based on ${taxYear} IRS rates and the filing information you provided. Always consult a qualified tax professional for
    official tax filing and planning. GigLedger is not responsible for any tax underpayments or penalties.
  </p>
</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html",
      "Content-Disposition": `attachment; filename="gigledger-report-${taxYear}.html"`,
    },
  });
}
