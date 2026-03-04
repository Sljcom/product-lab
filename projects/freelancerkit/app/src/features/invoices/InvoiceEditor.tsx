import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useInvoices } from "./useInvoices";
import { useClients } from "@/features/clients/useClients";
import InvoiceLineItems from "./InvoiceLineItems";
import type { InvoiceFormData, InvoiceItemFormData } from "@/types/invoice";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Card from "@/components/ui/Card";
import { formatCurrency, calculateInvoiceTotal } from "@/lib/utils";
import { format, addDays } from "date-fns";

function InvoiceEditor() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { create } = useInvoices();
  const { list: clientList } = useClients();

  const preselectedClient = searchParams.get("client") ?? "";
  const today = format(new Date(), "yyyy-MM-dd");
  const defaultDue = format(addDays(new Date(), 30), "yyyy-MM-dd");

  const [clientId, setClientId] = useState(preselectedClient);
  const [dueDate, setDueDate] = useState(defaultDue);
  const [taxRate, setTaxRate] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<InvoiceItemFormData[]>([
    { description: "", quantity: 1, rate: 0 },
  ]);

  const { subtotal, tax, total } = calculateInvoiceTotal(items, taxRate, discount);

  const clientOptions = (clientList.data ?? [])
    .filter((c) => !c.archived)
    .map((c) => ({ value: c.id, label: c.name }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!clientId) return;

    const formData: InvoiceFormData = {
      client_id: clientId,
      due_date: dueDate,
      tax_rate: taxRate,
      discount,
      notes: notes || undefined,
      items: items.filter((i) => i.description.trim()),
    };

    create.mutate(formData, {
      onSuccess: () => navigate("/invoices"),
    });
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button
        onClick={() => navigate("/invoices")}
        className="mb-4 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Invoices
      </button>

      <h1 className="mb-6 text-2xl font-bold text-gray-900">Create Invoice</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select
              label="Client"
              options={clientOptions}
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              placeholder="Select a client"
            />
            <Input label="Issue Date" type="date" value={today} disabled />
            <Input
              label="Due Date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Line Items
          </h2>
          <InvoiceLineItems items={items} onChange={setItems} />
        </Card>

        <Card>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Input
                label="Tax Rate (%)"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={taxRate}
                onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
              />
            </div>
            <div>
              <Input
                label="Discount ($)"
                type="number"
                min="0"
                step="0.01"
                value={discount}
                onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-gray-200 pt-4 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-gray-600">
                <span>Discount</span>
                <span>-{formatCurrency(discount)}</span>
              </div>
            )}
            {taxRate > 0 && (
              <div className="flex justify-between text-gray-600">
                <span>Tax ({taxRate}%)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </Card>

        <Card>
          <Textarea
            label="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Payment instructions, thank you message, etc."
          />
        </Card>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" type="button" onClick={() => navigate("/invoices")}>
            Cancel
          </Button>
          <Button type="submit" loading={create.isPending} disabled={!clientId}>
            Create Invoice
          </Button>
        </div>
      </form>
    </div>
  );
}

export default InvoiceEditor;
