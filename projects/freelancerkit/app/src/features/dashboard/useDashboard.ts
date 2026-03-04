import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { Invoice } from "@/types/invoice";
import { calculateInvoiceTotal } from "@/lib/utils";

interface DashboardStats {
  revenueThisMonth: number;
  revenueThisYear: number;
  outstandingAmount: number;
  outstandingCount: number;
  overdueAmount: number;
  overdueCount: number;
  totalClients: number;
  recentInvoices: Invoice[];
}

async function fetchDashboardStats(): Promise<DashboardStats> {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    .toISOString()
    .split("T")[0];
  const startOfYear = new Date(now.getFullYear(), 0, 1)
    .toISOString()
    .split("T")[0];
  const today = now.toISOString().split("T")[0];

  const [invoicesRes, clientsRes] = await Promise.all([
    supabase
      .from("invoices")
      .select("*, items:invoice_items(*), payments(*)")
      .order("created_at", { ascending: false }),
    supabase
      .from("clients")
      .select("id")
      .eq("archived", false),
  ]);

  if (invoicesRes.error) throw invoicesRes.error;
  if (clientsRes.error) throw clientsRes.error;

  const invoices = invoicesRes.data as Invoice[];
  const totalClients = clientsRes.data?.length ?? 0;

  let revenueThisMonth = 0;
  let revenueThisYear = 0;
  let outstandingAmount = 0;
  let outstandingCount = 0;
  let overdueAmount = 0;
  let overdueCount = 0;

  for (const inv of invoices) {
    const { total } = calculateInvoiceTotal(
      inv.items ?? [],
      inv.tax_rate,
      inv.discount,
    );

    if (inv.status === "paid" && inv.paid_at) {
      const paidDate = inv.paid_at.split("T")[0] ?? "";
      if (paidDate >= (startOfMonth ?? "")) revenueThisMonth += total;
      if (paidDate >= (startOfYear ?? "")) revenueThisYear += total;
    }

    if (inv.status === "sent" || inv.status === "viewed" || inv.status === "partial") {
      outstandingAmount += total;
      outstandingCount++;
    }

    if (
      (inv.status === "sent" || inv.status === "viewed" || inv.status === "overdue") &&
      inv.due_date < (today ?? "")
    ) {
      overdueAmount += total;
      overdueCount++;
    }
  }

  return {
    revenueThisMonth,
    revenueThisYear,
    outstandingAmount,
    outstandingCount,
    overdueAmount,
    overdueCount,
    totalClients,
    recentInvoices: invoices.slice(0, 5),
  };
}

export function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: fetchDashboardStats,
  });
}
