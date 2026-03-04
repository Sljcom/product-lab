import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Receipt } from "lucide-react";
import { useInvoices } from "./useInvoices";
import type { InvoiceStatus } from "@/types/invoice";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency, formatDate, calculateInvoiceTotal } from "@/lib/utils";
import clsx from "clsx";

const TABS: Array<{ value: InvoiceStatus | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "draft", label: "Draft" },
  { value: "sent", label: "Sent" },
  { value: "overdue", label: "Overdue" },
  { value: "paid", label: "Paid" },
];

function InvoiceList() {
  const navigate = useNavigate();
  const { list } = useInvoices();
  const [tab, setTab] = useState<InvoiceStatus | "all">("all");

  const filtered = useMemo(() => {
    if (!list.data) return [];
    if (tab === "all") return list.data;
    return list.data.filter((inv) => inv.status === tab);
  }, [list.data, tab]);

  if (list.isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
        <Button onClick={() => navigate("/invoices/new")}>
          <Plus className="mr-1.5 h-4 w-4" />
          New Invoice
        </Button>
      </div>

      {list.data && list.data.length > 0 && (
        <div className="mb-4 flex gap-1 rounded-lg bg-gray-100 p-1">
          {TABS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTab(t.value)}
              className={clsx(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                tab === t.value
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 && tab === "all" ? (
        <EmptyState
          icon={<Receipt className="h-12 w-12" />}
          title="No invoices yet"
          description="Create your first invoice in under 2 minutes."
          actionLabel="Create Invoice"
          onAction={() => navigate("/invoices/new")}
        />
      ) : filtered.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          No {tab} invoices.
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-left text-xs uppercase text-gray-500">
                <th className="px-4 py-3">Invoice #</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Due Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((invoice) => {
                const { total } = calculateInvoiceTotal(
                  invoice.items ?? [],
                  invoice.tax_rate,
                  invoice.discount,
                );
                return (
                  <tr
                    key={invoice.id}
                    className="border-b border-gray-100 last:border-0"
                  >
                    <td className="px-4 py-3">
                      <Link
                        to={`/invoices/${invoice.id}`}
                        className="font-medium text-primary-600 hover:text-primary-700"
                      >
                        {invoice.number}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={invoice.status} type="invoice" />
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {formatCurrency(total)}
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {formatDate(invoice.due_date)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default InvoiceList;
