"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { updateInvoice } from "@/actions/invoices";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { PageHeader } from "@/components/shared/PageHeader";
import { formatCurrency, formatDateInput } from "@/lib/utils";
import { PAYMENT_TERMS_OPTIONS } from "@/lib/constants";
import type { Invoice, LineItem, Client } from "@/types/database";
import { Trash2, Loader2, ArrowLeft, PlusCircle, Save } from "lucide-react";

interface FormLineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

interface EditInvoiceFormProps {
  invoice: Invoice & {
    line_items: LineItem[];
    client: { id: string; name: string; email: string | null } | null;
  };
  clients: Array<{ id: string; name: string; email: string | null }>;
  defaultCurrency: string;
}

let counter = 0;
function nextId() {
  return `edit-${++counter}`;
}

export function EditInvoiceForm({ invoice, clients, defaultCurrency }: EditInvoiceFormProps) {
  const [clientId, setClientId] = useState(invoice.client_id);
  const [lineItems, setLineItems] = useState<FormLineItem[]>(
    invoice.line_items
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((li) => ({
        id: nextId(),
        description: li.description,
        quantity: li.quantity,
        rate: li.rate,
      }))
  );
  const [taxRate, setTaxRate] = useState(invoice.tax_rate);
  const [issueDate, setIssueDate] = useState(formatDateInput(invoice.issue_date));
  const [dueDate, setDueDate] = useState(formatDateInput(invoice.due_date));
  const [notes, setNotes] = useState(invoice.notes ?? "");
  const [paymentTerms, setPaymentTerms] = useState(invoice.payment_terms ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;

  const addLineItem = useCallback(() => {
    setLineItems((prev) => [...prev, { id: nextId(), description: "", quantity: 1, rate: 0 }]);
  }, []);

  const removeLineItem = useCallback((id: string) => {
    setLineItems((prev) => (prev.length > 1 ? prev.filter((i) => i.id !== id) : prev));
  }, []);

  const updateLineItem = useCallback(
    (id: string, field: keyof FormLineItem, value: string | number) => {
      setLineItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
      );
    },
    []
  );

  async function handleSubmit() {
    if (!clientId) {
      setError("Please select a client");
      return;
    }
    if (lineItems.some((i) => !i.description.trim())) {
      setError("All line items need a description");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await updateInvoice(invoice.id, {
        client_id: clientId,
        issue_date: issueDate,
        due_date: dueDate,
        tax_rate: taxRate,
        notes: notes || undefined,
        payment_terms: paymentTerms || undefined,
        line_items: lineItems.map((i) => ({
          description: i.description,
          quantity: i.quantity,
          rate: i.rate,
        })),
      });

      if (result?.error) {
        setError(result.error);
      }
    } catch {
      // redirect may throw
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Link
        href={`/invoices/${invoice.id}`}
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {invoice.invoice_number}
      </Link>

      <PageHeader title={`Edit ${invoice.invoice_number}`} />

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          {/* Client */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-semibold text-gray-900">Client</h2>
            <Select
              name="client_id"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              options={[
                { value: "", label: "Select a client..." },
                ...clients.map((c) => ({ value: c.id, label: c.name })),
              ]}
            />
          </div>

          {/* Line Items */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-semibold text-gray-900">Line Items</h2>
            <div className="space-y-3">
              <div className="hidden grid-cols-12 gap-3 text-xs font-medium text-gray-500 sm:grid">
                <div className="col-span-5">Description</div>
                <div className="col-span-2">Qty</div>
                <div className="col-span-2">Rate</div>
                <div className="col-span-2 text-right">Amount</div>
                <div className="col-span-1" />
              </div>
              {lineItems.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-3 items-start">
                  <div className="col-span-12 sm:col-span-5">
                    <input
                      type="text"
                      placeholder="Description"
                      value={item.description}
                      onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={item.quantity}
                      onChange={(e) => updateLineItem(item.id, "quantity", Number(e.target.value))}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.rate}
                      onChange={(e) => updateLineItem(item.id, "rate", Number(e.target.value))}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div className="col-span-3 sm:col-span-2 flex items-center justify-end font-mono text-sm font-medium text-gray-900">
                    {formatCurrency(item.quantity * item.rate, defaultCurrency)}
                  </div>
                  <div className="col-span-1 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => removeLineItem(item.id)}
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-red-500 transition-colors"
                      disabled={lineItems.length === 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addLineItem}
              className="mt-4 flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
            >
              <PlusCircle className="h-4 w-4" />
              Add Line Item
            </button>
          </div>

          {/* Details */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-semibold text-gray-900">Details</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input label="Issue Date" type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
              <Input label="Due Date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              <Input label="Tax Rate (%)" type="number" step="0.01" min="0" value={String(taxRate)} onChange={(e) => setTaxRate(Number(e.target.value))} />
              <Select label="Payment Terms" value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} options={PAYMENT_TERMS_OPTIONS.map((t) => ({ value: t.value, label: t.label }))} />
            </div>
            <div className="mt-4">
              <Textarea label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Payment instructions, thank you message, etc." />
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <div className="sticky top-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 font-semibold text-gray-900">Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-mono font-medium">{formatCurrency(subtotal, defaultCurrency)}</span>
              </div>
              {taxRate > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>Tax ({taxRate}%)</span>
                  <span className="font-mono font-medium">{formatCurrency(taxAmount, defaultCurrency)}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="font-mono text-xl font-bold text-gray-900">{formatCurrency(total, defaultCurrency)}</span>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <Button className="w-full" onClick={handleSubmit} disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
