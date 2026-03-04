"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { createInvoice } from "@/actions/invoices";
import { createClientAction } from "@/actions/clients";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";
import { PageHeader } from "@/components/shared/PageHeader";
import { formatCurrency, formatDateInput } from "@/lib/utils";
import { PAYMENT_TERMS_OPTIONS } from "@/lib/constants";
import { PlusCircle, Trash2, Loader2, ArrowLeft, Plus } from "lucide-react";

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

interface InvoiceFormProps {
  clients: Array<{ id: string; name: string; email: string | null }>;
  defaultTaxRate: number;
  defaultPaymentTerms: string;
  defaultNotes: string;
  defaultCurrency: string;
}

let lineItemCounter = 0;
function nextId() {
  return `item-${++lineItemCounter}`;
}

export function InvoiceForm({
  clients,
  defaultTaxRate,
  defaultPaymentTerms,
  defaultNotes,
  defaultCurrency,
}: InvoiceFormProps) {
  const [clientId, setClientId] = useState("");
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: nextId(), description: "", quantity: 1, rate: 0 },
  ]);
  const [taxRate, setTaxRate] = useState(defaultTaxRate);
  const [issueDate, setIssueDate] = useState(formatDateInput(new Date()));
  const [dueDate, setDueDate] = useState(
    formatDateInput(new Date(Date.now() + 30 * 86400000))
  );
  const [notes, setNotes] = useState(defaultNotes);
  const [paymentTerms, setPaymentTerms] = useState(defaultPaymentTerms);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showNewClient, setShowNewClient] = useState(false);
  const [creatingClient, setCreatingClient] = useState(false);

  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;

  const addLineItem = useCallback(() => {
    setLineItems((prev) => [...prev, { id: nextId(), description: "", quantity: 1, rate: 0 }]);
  }, []);

  const removeLineItem = useCallback((id: string) => {
    setLineItems((prev) => prev.length > 1 ? prev.filter((i) => i.id !== id) : prev);
  }, []);

  const updateLineItem = useCallback((id: string, field: keyof LineItem, value: string | number) => {
    setLineItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }, []);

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
      const result = await createInvoice({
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
      // redirect throws — expected
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateClient(formData: FormData) {
    setCreatingClient(true);
    const result = await createClientAction(formData);
    setCreatingClient(false);
    if (result?.error) {
      setError(result.error);
    } else if (result?.client) {
      setClientId(result.client.id);
      setShowNewClient(false);
    }
  }

  return (
    <div>
      <Link
        href="/invoices"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Invoices
      </Link>

      <PageHeader title="New Invoice" />

      {error && (
        <div className="mb-6 rounded-lg bg-danger-50 p-3 text-sm text-danger-700">{error}</div>
      )}

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Form */}
        <div className="space-y-6 lg:col-span-3">
          {/* Client Selection */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-semibold text-gray-900">Client</h2>
            <div className="flex gap-3">
              <div className="flex-1">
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
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowNewClient(true)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Line Items */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-semibold text-gray-900">Line Items</h2>
            <div className="space-y-3">
              {/* Header */}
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
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-danger-500 transition-colors"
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
              <Input
                label="Issue Date"
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
              />
              <Input
                label="Due Date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
              <Input
                label="Tax Rate (%)"
                type="number"
                step="0.01"
                min="0"
                value={String(taxRate)}
                onChange={(e) => setTaxRate(Number(e.target.value))}
              />
              <Select
                label="Payment Terms"
                value={paymentTerms}
                onChange={(e) => setPaymentTerms(e.target.value)}
                options={PAYMENT_TERMS_OPTIONS.map((t) => ({ value: t.value, label: t.label }))}
              />
            </div>
            <div className="mt-4">
              <Textarea
                label="Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Payment instructions, thank you message, etc."
              />
            </div>
          </div>
        </div>

        {/* Preview sidebar */}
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

            <div className="mt-6 space-y-3">
              <Button className="w-full" onClick={handleSubmit} disabled={loading}>
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <PlusCircle className="mr-2 h-4 w-4" />
                )}
                Create Invoice
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* New Client Modal */}
      <Modal open={showNewClient} onClose={() => setShowNewClient(false)} title="Add Client">
        <form action={handleCreateClient} className="space-y-4">
          <Input label="Name" name="name" placeholder="Client name" required />
          <Input label="Email" name="email" type="email" placeholder="client@example.com" />
          <Input label="Phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" />
          <div className="flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setShowNewClient(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={creatingClient}>
              {creatingClient ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Add Client
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
