"use client";

import { useState } from "react";
import Link from "next/link";
import { updateInvoiceStatus, duplicateInvoice, voidInvoice } from "@/actions/invoices";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { PageHeader } from "@/components/shared/PageHeader";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Invoice, LineItem, Client, Profile, Address, InvoiceStatus } from "@/types/database";
import {
  ArrowLeft, Send, CheckCircle, Copy, Ban, Download,
  Loader2, AlertTriangle, FileText, Building2, User
} from "lucide-react";

interface InvoiceDetailProps {
  invoice: Invoice & { line_items: LineItem[]; client: Client | null };
  profile: Profile | null;
}

export function InvoiceDetail({ invoice, profile }: InvoiceDetailProps) {
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [showVoid, setShowVoid] = useState(false);

  const clientAddress = invoice.client?.address as Address | null;
  const businessAddress = profile?.business_address as Address | null;

  async function handleAction(action: string) {
    setActionLoading(action);
    try {
      switch (action) {
        case "send":
          await updateInvoiceStatus(invoice.id, "sent");
          break;
        case "paid":
          await updateInvoiceStatus(invoice.id, "paid");
          break;
        case "duplicate":
          await duplicateInvoice(invoice.id);
          break;
        case "void":
          await voidInvoice(invoice.id);
          setShowVoid(false);
          break;
      }
    } catch {
      // redirect throws — expected
    } finally {
      setActionLoading(null);
    }
  }

  const isPaid = invoice.status === "paid";
  const isVoid = invoice.status === "void";
  const isDraft = invoice.status === "draft";

  return (
    <div>
      <Link
        href="/invoices"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Invoices
      </Link>

      <PageHeader
        title={invoice.invoice_number}
        action={
          <div className="flex flex-wrap gap-2">
            {isDraft && (
              <Button onClick={() => handleAction("send")} disabled={actionLoading === "send"}>
                {actionLoading === "send" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                Mark as Sent
              </Button>
            )}
            {!isPaid && !isVoid && (
              <Button variant="secondary" onClick={() => handleAction("paid")} disabled={actionLoading === "paid"}>
                {actionLoading === "paid" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-2 h-4 w-4" />}
                Mark Paid
              </Button>
            )}
            <Button variant="secondary" onClick={() => handleAction("duplicate")} disabled={actionLoading === "duplicate"}>
              {actionLoading === "duplicate" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Copy className="mr-2 h-4 w-4" />}
              Duplicate
            </Button>
            <Link href={`/api/invoices/${invoice.id}/pdf`} target="_blank">
              <Button variant="secondary">
                <Download className="mr-2 h-4 w-4" />
                PDF
              </Button>
            </Link>
            {!isPaid && !isVoid && (
              <Button variant="danger" onClick={() => setShowVoid(true)}>
                <Ban className="mr-2 h-4 w-4" />
                Void
              </Button>
            )}
          </div>
        }
      />

      {/* Invoice Preview */}
      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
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
            {businessAddress && (
              <p className="text-sm text-gray-500">
                {[businessAddress.street, businessAddress.city, businessAddress.state, businessAddress.zip].filter(Boolean).join(", ")}
              </p>
            )}
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end gap-3">
              <FileText className="h-6 w-6 text-primary-600" />
              <span className="text-2xl font-bold text-gray-900">INVOICE</span>
            </div>
            <p className="mt-2 text-sm text-gray-500">{invoice.invoice_number}</p>
            <div className="mt-1">
              <StatusBadge status={invoice.status as InvoiceStatus} />
            </div>
          </div>
        </div>

        <div className="my-6 border-t border-gray-200" />

        {/* Client & Dates */}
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
            {clientAddress && (
              <p className="text-sm text-gray-500">
                {[clientAddress.street, clientAddress.city, clientAddress.state, clientAddress.zip].filter(Boolean).join(", ")}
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
              {invoice.payment_terms && (
                <div>
                  <p className="text-gray-400">Terms</p>
                  <p className="font-medium text-gray-900">{invoice.payment_terms}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="my-6 border-t border-gray-200" />

        {/* Line Items Table */}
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
            {invoice.line_items
              .sort((a, b) => a.sort_order - b.sort_order)
              .map((item) => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="py-3 text-gray-900">{item.description}</td>
                  <td className="py-3 text-right font-mono text-gray-600">{item.quantity}</td>
                  <td className="py-3 text-right font-mono text-gray-600">
                    {formatCurrency(item.rate, invoice.currency)}
                  </td>
                  <td className="py-3 text-right font-mono font-medium text-gray-900">
                    {formatCurrency(item.amount, invoice.currency)}
                  </td>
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
              <span className="font-mono text-xl font-bold text-gray-900">
                {formatCurrency(invoice.total, invoice.currency)}
              </span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <>
            <div className="my-6 border-t border-gray-200" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Notes</p>
              <p className="mt-1 whitespace-pre-wrap text-sm text-gray-600">{invoice.notes}</p>
            </div>
          </>
        )}
      </div>

      {/* Void Modal */}
      <Modal open={showVoid} onClose={() => setShowVoid(false)} title="Void Invoice">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger-500" />
          <div>
            <p className="text-sm text-gray-700">
              This will void invoice {invoice.invoice_number}. Voided invoices cannot be un-voided.
            </p>
            <div className="mt-4 flex gap-3">
              <Button
                variant="danger"
                onClick={() => handleAction("void")}
                disabled={actionLoading === "void"}
              >
                {actionLoading === "void" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Void Invoice
              </Button>
              <Button variant="ghost" onClick={() => setShowVoid(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
