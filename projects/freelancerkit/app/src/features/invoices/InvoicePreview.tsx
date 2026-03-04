import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Send, CheckCircle, DollarSign } from "lucide-react";
import { useState } from "react";
import { useInvoice, useInvoices } from "./useInvoices";
import PaymentForm from "./PaymentForm";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency, formatDate, calculateInvoiceTotal } from "@/lib/utils";
import type { PaymentFormData } from "@/types/invoice";

function InvoicePreview() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: invoice, isLoading } = useInvoice(id ?? "");
  const { updateStatus, addPayment } = useInvoices();
  const [showPayment, setShowPayment] = useState(false);

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  if (!invoice) {
    return <p className="py-12 text-center text-gray-500">Invoice not found.</p>;
  }

  const items = invoice.items ?? [];
  const { subtotal, tax, total } = calculateInvoiceTotal(
    items,
    invoice.tax_rate,
    invoice.discount,
  );

  const totalPaid = (invoice.payments ?? []).reduce((sum, p) => sum + p.amount, 0);
  const remaining = total - totalPaid;

  function handleSend() {
    updateStatus.mutate({ id: invoice!.id, status: "sent" });
  }

  function handleMarkPaid() {
    updateStatus.mutate({ id: invoice!.id, status: "paid" });
  }

  function handleRecordPayment(data: PaymentFormData) {
    addPayment.mutate(
      { ...data, invoiceId: invoice!.id },
      { onSuccess: () => setShowPayment(false) },
    );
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

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">
            {invoice.number}
          </h1>
          <StatusBadge status={invoice.status} type="invoice" />
        </div>
        <div className="flex gap-2">
          {invoice.status === "draft" && (
            <Button onClick={handleSend} loading={updateStatus.isPending}>
              <Send className="mr-1.5 h-4 w-4" />
              Mark as Sent
            </Button>
          )}
          {(invoice.status === "sent" || invoice.status === "overdue" || invoice.status === "partial") && (
            <>
              <Button
                variant="secondary"
                onClick={() => setShowPayment(true)}
              >
                <DollarSign className="mr-1.5 h-4 w-4" />
                Record Payment
              </Button>
              <Button onClick={handleMarkPaid}>
                <CheckCircle className="mr-1.5 h-4 w-4" />
                Mark as Paid
              </Button>
            </>
          )}
        </div>
      </div>

      <Card>
        <div className="mb-6 flex justify-between text-sm text-gray-600">
          <div>
            <p>Issue Date: {formatDate(invoice.issue_date)}</p>
            <p>Due Date: {formatDate(invoice.due_date)}</p>
          </div>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-xs uppercase text-gray-500">
              <th className="pb-2">Description</th>
              <th className="pb-2 text-right">Qty</th>
              <th className="pb-2 text-right">Rate</th>
              <th className="pb-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-gray-100">
                <td className="py-2">{item.description}</td>
                <td className="py-2 text-right">{item.quantity}</td>
                <td className="py-2 text-right">{formatCurrency(item.rate)}</td>
                <td className="py-2 text-right font-medium">
                  {formatCurrency(item.quantity * item.rate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 space-y-1 border-t border-gray-200 pt-4 text-right text-sm">
          <p className="text-gray-600">Subtotal: {formatCurrency(subtotal)}</p>
          {invoice.discount > 0 && (
            <p className="text-gray-600">Discount: -{formatCurrency(invoice.discount)}</p>
          )}
          {invoice.tax_rate > 0 && (
            <p className="text-gray-600">Tax ({invoice.tax_rate}%): {formatCurrency(tax)}</p>
          )}
          <p className="text-lg font-bold text-gray-900">
            Total: {formatCurrency(total)}
          </p>
          {totalPaid > 0 && (
            <>
              <p className="text-green-600">Paid: {formatCurrency(totalPaid)}</p>
              <p className="font-semibold text-gray-900">
                Remaining: {formatCurrency(remaining)}
              </p>
            </>
          )}
        </div>

        {invoice.notes && (
          <div className="mt-6 border-t border-gray-200 pt-4">
            <p className="text-sm text-gray-600">{invoice.notes}</p>
          </div>
        )}
      </Card>

      <Modal
        open={showPayment}
        onClose={() => setShowPayment(false)}
        title="Record Payment"
      >
        <PaymentForm
          maxAmount={remaining}
          onSubmit={handleRecordPayment}
          loading={addPayment.isPending}
        />
      </Modal>
    </div>
  );
}

export default InvoicePreview;
