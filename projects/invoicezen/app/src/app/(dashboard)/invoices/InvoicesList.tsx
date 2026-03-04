"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/icons/EmptyState";
import { formatCurrency, formatDate, getCurrentMonth } from "@/lib/utils";
import { FREE_INVOICE_LIMIT } from "@/lib/constants";
import type { Invoice, InvoiceStatus } from "@/types/database";
import { PlusCircle, Search, Filter } from "lucide-react";

interface InvoiceWithClient extends Invoice {
  client: { id: string; name: string; email: string | null } | null;
}

interface InvoicesListProps {
  invoices: InvoiceWithClient[];
  plan: string;
  invoiceCount: number;
  invoiceMonth: string;
}

export function InvoicesList({ invoices, plan, invoiceCount, invoiceMonth }: InvoicesListProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const currentMonth = getCurrentMonth();
  const isLimitReached = plan === "free" && invoiceMonth === currentMonth && invoiceCount >= FREE_INVOICE_LIMIT;

  const filtered = invoices.filter((inv) => {
    const matchesSearch =
      inv.invoice_number.toLowerCase().includes(search.toLowerCase()) ||
      inv.client?.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statuses = ["all", "draft", "sent", "paid", "overdue", "void"];

  return (
    <div>
      <PageHeader
        title="Invoices"
        description={`${invoices.length} invoice${invoices.length !== 1 ? "s" : ""}`}
        action={
          isLimitReached ? (
            <Link href="/pricing">
              <Button>Upgrade to Pro</Button>
            </Link>
          ) : (
            <Link href="/invoices/new">
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                New Invoice
              </Button>
            </Link>
          )
        }
      />

      {isLimitReached && (
        <div className="mb-6 rounded-xl border border-warning-200 bg-warning-50 p-4">
          <p className="text-sm text-warning-800">
            You&apos;ve used {invoiceCount}/{FREE_INVOICE_LIMIT} free invoices this month.{" "}
            <Link href="/pricing" className="font-medium underline">Upgrade to Pro</Link>{" "}
            for unlimited invoicing.
          </p>
        </div>
      )}

      {invoices.length === 0 ? (
        <EmptyState
          type="invoices"
          title="No invoices yet"
          description="Create your first invoice in 60 seconds."
          action={
            <Link href="/invoices/new">
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Invoice
              </Button>
            </Link>
          }
        />
      ) : (
        <>
          {/* Filters */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search invoices..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-400" />
              {statuses.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                    statusFilter === s
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Invoice</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 hidden sm:table-cell">Client</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 hidden md:table-cell">Date</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 hidden md:table-cell">Due</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Status</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-500">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <Link href={`/invoices/${inv.id}`} className="font-medium text-primary-600 hover:text-primary-700">
                        {inv.invoice_number}
                      </Link>
                      <p className="mt-0.5 text-xs text-gray-400 sm:hidden">{inv.client?.name}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">{inv.client?.name ?? "—"}</td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{formatDate(inv.issue_date)}</td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{formatDate(inv.due_date)}</td>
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
        </>
      )}
    </div>
  );
}
