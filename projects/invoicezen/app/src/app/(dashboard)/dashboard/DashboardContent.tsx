"use client";

import Link from "next/link";
import { formatCurrency, getStatusColorString } from "@/lib/utils";
import { FREE_INVOICE_LIMIT } from "@/lib/constants";
import { EmptyState } from "@/components/icons/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import type { Profile, Invoice, InvoiceStatus } from "@/types/database";
import {
  PlusCircle,
  DollarSign,
  Clock,
  AlertTriangle,
  FileText,
  ArrowRight,
} from "lucide-react";

interface DashboardInvoice extends Invoice {
  client: { name: string } | null;
}

interface DashboardContentProps {
  profile: Profile;
  invoices: DashboardInvoice[];
}

export function DashboardContent({ profile, invoices }: DashboardContentProps) {
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const thisYear = now.getFullYear();

  const paidInvoices = invoices.filter((i) => i.status === "paid");
  const revenueThisMonth = paidInvoices
    .filter((i) => i.paid_at && i.paid_at.startsWith(thisMonth))
    .reduce((sum, i) => sum + i.total, 0);

  const revenueThisYear = paidInvoices
    .filter((i) => i.paid_at && new Date(i.paid_at).getFullYear() === thisYear)
    .reduce((sum, i) => sum + i.total, 0);

  const outstanding = invoices
    .filter((i) => i.status === "sent" || i.status === "overdue")
    .reduce((sum, i) => sum + i.total, 0);

  const overdue = invoices
    .filter((i) => i.status === "overdue" || (i.status === "sent" && new Date(i.due_date) < now))
    .reduce((sum, i) => sum + i.total, 0);

  const overdueCount = invoices.filter(
    (i) => i.status === "overdue" || (i.status === "sent" && new Date(i.due_date) < now)
  ).length;

  const statusCounts = invoices.reduce(
    (acc, i) => {
      const status = i.status === "sent" && new Date(i.due_date) < now ? "overdue" : i.status;
      acc[status] = (acc[status] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const recentInvoices = invoices.slice(0, 5);
  const invoicesUsed = profile.invoice_month === thisMonth ? profile.invoice_count_this_month : 0;
  const isFree = profile.plan === "free";

  // Monthly revenue for last 6 months
  const monthlyRevenue: Array<{ month: string; amount: number }> = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleDateString("en-US", { month: "short" });
    const amount = paidInvoices
      .filter((inv) => inv.paid_at && inv.paid_at.startsWith(key))
      .reduce((sum, inv) => sum + inv.total, 0);
    monthlyRevenue.push({ month: label, amount });
  }

  const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.amount), 1);

  if (invoices.length === 0) {
    return (
      <div>
        <PageHeader title="Dashboard" description="Welcome to InvoiceZen" />
        <EmptyState
          type="invoices"
          title="Create your first invoice in 60 seconds"
          description="Add a client, describe the work, hit send. It's that simple."
          action={
            <Link href="/invoices/new">
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                New Invoice
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description={`${profile.business_name}`}
        action={
          <Link href="/invoices/new">
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Invoice
            </Button>
          </Link>
        }
      />

      {/* Stats Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Revenue This Month"
          value={formatCurrency(revenueThisMonth)}
          icon={DollarSign}
          color="text-emerald-600"
          bgColor="bg-emerald-50"
        />
        <StatCard
          label="Revenue This Year"
          value={formatCurrency(revenueThisYear)}
          icon={DollarSign}
          color="text-primary-600"
          bgColor="bg-primary-50"
        />
        <StatCard
          label="Outstanding"
          value={formatCurrency(outstanding)}
          icon={Clock}
          color="text-sky-600"
          bgColor="bg-sky-50"
        />
        <StatCard
          label="Overdue"
          value={formatCurrency(overdue)}
          subtitle={overdueCount > 0 ? `${overdueCount} invoice${overdueCount > 1 ? "s" : ""}` : undefined}
          icon={AlertTriangle}
          color="text-amber-600"
          bgColor="bg-amber-50"
        />
      </div>

      {/* Free tier usage */}
      {isFree && (
        <div className="mt-6 rounded-xl border border-primary-200 bg-primary-50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-900">
                {invoicesUsed}/{FREE_INVOICE_LIMIT} free invoices used this month
              </p>
              <div className="mt-2 h-2 w-48 rounded-full bg-primary-200">
                <div
                  className="h-2 rounded-full bg-primary-600 transition-all"
                  style={{ width: `${Math.min(100, (invoicesUsed / FREE_INVOICE_LIMIT) * 100)}%` }}
                />
              </div>
            </div>
            {invoicesUsed >= FREE_INVOICE_LIMIT && (
              <Link href="/pricing">
                <Button size="sm">Upgrade to Pro</Button>
              </Link>
            )}
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Revenue Chart */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h3 className="mb-6 font-semibold text-gray-900">Monthly Revenue</h3>
          <div className="flex items-end gap-2" style={{ height: 160 }}>
            {monthlyRevenue.map((m) => (
              <div key={m.month} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs font-medium text-gray-600">
                  {m.amount > 0 ? formatCurrency(m.amount) : ""}
                </span>
                <div
                  className="w-full rounded-t-md bg-primary-500 transition-all hover:bg-primary-600"
                  style={{
                    height: `${Math.max(4, (m.amount / maxRevenue) * 120)}px`,
                  }}
                />
                <span className="text-xs text-gray-500">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Status Overview */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 font-semibold text-gray-900">Invoice Status</h3>
          <div className="space-y-3">
            {(["draft", "sent", "paid", "overdue", "void"] as InvoiceStatus[]).map((status) => {
              const count = statusCounts[status] ?? 0;
              if (count === 0) return null;
              return (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColorString(status)}`}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-medium text-gray-700">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Invoices */}
      <div className="mt-8 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h3 className="font-semibold text-gray-900">Recent Invoices</h3>
          <Link
            href="/invoices"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="divide-y divide-gray-100">
          {recentInvoices.map((invoice) => (
            <Link
              key={invoice.id}
              href={`/invoices/${invoice.id}`}
              className="flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {invoice.invoice_number}
                  </p>
                  <p className="text-xs text-gray-500">
                    {invoice.client?.name ?? "Unknown client"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm font-medium text-gray-900">
                  {formatCurrency(invoice.total, invoice.currency)}
                </span>
                <Badge status={
                  invoice.status === "sent" && new Date(invoice.due_date) < now
                    ? "overdue"
                    : invoice.status
                } />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
}

function StatCard({ label, value, subtitle, icon: Icon, color, bgColor }: StatCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${bgColor}`}>
          <Icon className={`h-5 w-5 ${color}`} />
        </div>
        <div>
          <p className="text-xs font-medium text-gray-500">{label}</p>
          <p className="font-mono text-xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
