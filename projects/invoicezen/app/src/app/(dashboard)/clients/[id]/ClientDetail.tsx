"use client";

import { useState } from "react";
import Link from "next/link";
import { updateClientAction } from "@/actions/clients";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Modal } from "@/components/ui/modal";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Client, Invoice, Address, InvoiceStatus } from "@/types/database";
import { Pencil, PlusCircle, FileText, Loader2, ArrowLeft } from "lucide-react";

interface ClientDetailProps {
  client: Client;
  invoices: Invoice[];
}

export function ClientDetail({ client, invoices }: ClientDetailProps) {
  const [showEdit, setShowEdit] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const address = client.address as Address | null;
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const totalPaid = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.total, 0);
  const totalOutstanding = totalInvoiced - totalPaid;

  async function handleUpdate(formData: FormData) {
    setSaving(true);
    setError(null);
    const result = await updateClientAction(client.id, formData);
    setSaving(false);
    if (result?.error) {
      setError(result.error);
    } else {
      setShowEdit(false);
    }
  }

  return (
    <div>
      <Link
        href="/clients"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Clients
      </Link>

      <PageHeader
        title={client.name}
        description={[client.email, client.phone].filter(Boolean).join(" · ")}
        action={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setShowEdit(true)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Button>
            <Button onClick={() => window.location.href = `/invoices/new?client=${client.id}`}>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Invoice
            </Button>
          </div>
        }
      />

      {/* Stats */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Invoiced</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-gray-900">{formatCurrency(totalInvoiced)}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Paid</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-success-600">{formatCurrency(totalPaid)}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Outstanding</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-warning-600">{formatCurrency(totalOutstanding)}</p>
        </div>
      </div>

      {/* Invoice History */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Invoices</h2>
        {invoices.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
            <FileText className="mx-auto h-8 w-8 text-gray-300" />
            <p className="mt-2 text-sm text-gray-500">No invoices for this client yet.</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Invoice</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Date</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Status</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-500">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <Link href={`/invoices/${inv.id}`} className="font-medium text-primary-600 hover:text-primary-700">
                        {inv.invoice_number}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{formatDate(inv.issue_date)}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={inv.status as InvoiceStatus} />
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-medium text-gray-900">
                      {formatCurrency(inv.total, inv.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal open={showEdit} onClose={() => setShowEdit(false)} title="Edit Client">
        {error && (
          <div className="mb-4 rounded-lg bg-danger-50 p-3 text-sm text-danger-700">{error}</div>
        )}
        <form action={handleUpdate} className="space-y-4">
          <Input label="Name" name="name" defaultValue={client.name} required />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Email" name="email" type="email" defaultValue={client.email ?? ""} />
            <Input label="Phone" name="phone" type="tel" defaultValue={client.phone ?? ""} />
          </div>
          <Input label="Street" name="street" defaultValue={address?.street ?? ""} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Input label="City" name="city" defaultValue={address?.city ?? ""} />
            <Input label="State" name="state" defaultValue={address?.state ?? ""} />
            <Input label="ZIP" name="zip" defaultValue={address?.zip ?? ""} />
            <Input label="Country" name="country" defaultValue={address?.country ?? ""} />
          </div>
          <Textarea label="Notes" name="notes" defaultValue={client.notes ?? ""} />
          <div className="flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setShowEdit(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>
              {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
