import { notFound } from "next/navigation";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatCurrency, formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/badge";
import { Logo } from "@/components/icons/Logo";
import type { Address, InvoiceStatus } from "@/types/database";
import { Download, FileText, Building2, User } from "lucide-react";

interface PageProps {
  params: Promise<{ token: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { token } = await params;
  const supabase = createAdminClient();
  const { data: invoice } = await supabase
    .from("invoices")
    .select("invoice_number, total, currency")
    .eq("public_token", token)
    .single();

  if (!invoice) return { title: "Invoice Not Found" };
  return {
    title: `${invoice.invoice_number} — ${formatCurrency(invoice.total, invoice.currency)}`,
  };
}

export default async function PublicInvoicePage({ params }: PageProps) {
  const { token } = await params;
  const supabase = createAdminClient();

  const { data: invoice } = await supabase
    .from("invoices")
    .select("*, line_items(*), client:clients(*)")
    .eq("public_token", token)
    .single();

  if (!invoice) notFound();

  // Mark as viewed if sent
  if (invoice.status === "sent" && !invoice.viewed_at) {
    await supabase
      .from("invoices")
      .update({ viewed_at: new Date().toISOString() })
      .eq("id", invoice.id);
  }

  // Get business profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", invoice.user_id)
    .single();

  const businessAddr = profile?.business_address as Address | null;
  const clientAddr = invoice.client?.address as Address | null;
  const sortedItems = [...(invoice.line_items ?? [])].sort(
    (a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order
  );
  const showBranding = profile?.plan === "free";

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Top bar */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <FileText className="h-4 w-4" />
            <span>{invoice.invoice_number}</span>
            <StatusBadge status={invoice.status as InvoiceStatus} />
          </div>
          <Link
            href={`/api/invoices/${invoice.id}/pdf`}
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </Link>
        </div>
      </div>

      {/* Invoice */}
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm sm:p-12">
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 sm:flex-row">
            <div>
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary-600" />
                <span className="text-lg font-bold text-gray-900">{profile?.business_name}</span>
              </div>
              {profile?.business_email && (
                <p className="mt-1 text-sm text-gray-500">{profile.business_email}</p>
              )}
              {profile?.business_phone && (
                <p className="text-sm text-gray-500">{profile.business_phone}</p>
              )}
              {businessAddr && (
                <p className="text-sm text-gray-500">
                  {[businessAddr.street, businessAddr.city, businessAddr.state, businessAddr.zip].filter(Boolean).join(", ")}
                </p>
              )}
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-2">
                <FileText className="h-6 w-6 text-primary-600" />
                <span className="text-2xl font-bold text-gray-900">INVOICE</span>
              </div>
              <p className="mt-2 text-sm text-gray-500">{invoice.invoice_number}</p>
            </div>
          </div>

          <div className="my-6 border-t border-gray-200" />

          {/* Client + Dates */}
          <div className="flex flex-col justify-between gap-6 sm:flex-row">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Bill To</p>
              <div className="mt-1 flex items-center gap-1.5">
                <User className="h-4 w-4 text-gray-400" />
                <span className="font-semibold text-gray-900">{invoice.client?.name}</span>
              </div>
              {invoice.client?.email && (
                <p className="mt-0.5 text-sm text-gray-500">{invoice.client.email}</p>
              )}
              {clientAddr && (
                <p className="text-sm text-gray-500">
                  {[clientAddr.street, clientAddr.city, clientAddr.state, clientAddr.zip].filter(Boolean).join(", ")}
                </p>
              )}
            </div>
            <div className="text-sm sm:text-right">
              <div className="flex justify-between gap-8 sm:flex-col sm:gap-1">
                <div>
                  <p className="text-gray-400">Issue Date</p>
                  <p className="font-medium text-gray-900">{formatDate(invoice.issue_date)}</p>
                </div>
                <div>
                  <p className="text-gray-400">Due Date</p>
                  <p className="font-medium text-gray-900">{formatDate(invoice.due_date)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="my-6 border-t border-gray-200" />

          {/* Line Items */}
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="pb-2 text-left font-medium text-gray-500">Description</th>
                <th className="pb-2 text-right font-medium text-gray-500">Qty</th>
                <th className="pb-2 text-right font-medium text-gray-500">Rate</th>
                <th className="pb-2 text-right font-medium text-gray-500">Amount</th>
              </tr>
            </thead>
            <tbody>
              {sortedItems.map((item: { id: string; description: string; quantity: number; rate: number; amount: number }) => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="py-3 text-gray-900">{item.description}</td>
                  <td className="py-3 text-right font-mono text-gray-600">{item.quantity}</td>
                  <td className="py-3 text-right font-mono text-gray-600">{formatCurrency(item.rate, invoice.currency)}</td>
                  <td className="py-3 text-right font-mono font-medium text-gray-900">{formatCurrency(item.amount, invoice.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div className="mt-4 flex justify-end">
            <div className="w-64 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-mono">{formatCurrency(invoice.subtotal, invoice.currency)}</span>
              </div>
              {invoice.tax_rate > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>Tax ({invoice.tax_rate}%)</span>
                  <span className="font-mono">{formatCurrency(invoice.tax_amount, invoice.currency)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-200 pt-2">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-mono text-xl font-bold text-gray-900">{formatCurrency(invoice.total, invoice.currency)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <>
              <div className="my-6 border-t border-gray-200" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Notes / Payment Instructions</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-gray-600">{invoice.notes}</p>
              </div>
            </>
          )}

          {/* Branding */}
          {showBranding && (
            <div className="mt-8 border-t border-gray-100 pt-4 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-primary-600 transition-colors"
              >
                Created with <Logo size="sm" showText />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
