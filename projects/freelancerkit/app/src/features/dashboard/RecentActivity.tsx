import { Link } from "react-router-dom";
import type { Invoice } from "@/types/invoice";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatCurrency, formatRelativeDate, calculateInvoiceTotal } from "@/lib/utils";

interface RecentActivityProps {
  invoices: Invoice[];
}

function RecentActivity({ invoices }: RecentActivityProps) {
  if (invoices.length === 0) {
    return (
      <Card>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Recent Invoices
        </h2>
        <p className="text-sm text-gray-500">
          No invoices yet. Create your first one!
        </p>
      </Card>
    );
  }

  return (
    <Card padding={false}>
      <div className="px-6 pt-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Invoices
        </h2>
      </div>
      <div className="mt-4">
        {invoices.map((invoice) => {
          const { total } = calculateInvoiceTotal(
            invoice.items ?? [],
            invoice.tax_rate,
            invoice.discount,
          );
          return (
            <Link
              key={invoice.id}
              to={`/invoices/${invoice.id}`}
              className="flex items-center justify-between border-t border-gray-100 px-6 py-3 transition-colors hover:bg-gray-50"
            >
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {invoice.number}
                </p>
                <p className="text-xs text-gray-500">
                  {formatRelativeDate(invoice.created_at)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">
                  {formatCurrency(total)}
                </span>
                <StatusBadge status={invoice.status} type="invoice" />
              </div>
            </Link>
          );
        })}
      </div>
    </Card>
  );
}

export default RecentActivity;
