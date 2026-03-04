import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import EmptyInvoices from "@/components/illustrations/EmptyInvoices";
import { Plus } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Invoices" };

export default async function InvoicesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: invoices } = await supabase
    .from("invoices")
    .select("id, status, total, created_at, sent_at, paid_at, due_date, clients(name)")
    .eq("sitter_id", user.id)
    .order("created_at", { ascending: false });

  const statusVariant: Record<string, "default" | "teal" | "warning" | "success" | "danger"> = {
    draft: "default",
    sent: "warning",
    paid: "success",
    cancelled: "danger",
  };

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const totalOutstanding = (invoices ?? []).filter((i) => i.status === "sent").reduce((acc, i) => acc + (i.total ?? 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Invoices</h1>
          {totalOutstanding > 0 && (
            <p className="text-sm text-amber-pro font-medium mt-0.5 currency">${totalOutstanding.toFixed(2)} outstanding</p>
          )}
        </div>
        <Link href="/invoices/new" className="inline-flex items-center gap-2 bg-teal text-white font-semibold px-3 py-1.5 rounded-xl text-sm hover:bg-teal-dark transition-colors">
          <Plus size={16} /> New invoice
        </Link>
      </div>

      {!invoices || invoices.length === 0 ? (
        <EmptyState
          illustration={<EmptyInvoices />}
          title="No invoices yet"
          description="Create your first invoice from completed bookings."
          action={
            <Link href="/invoices/new" className="inline-flex items-center gap-2 bg-teal text-white font-semibold px-4 py-2 rounded-xl text-sm hover:bg-teal-dark transition-colors">
              <Plus size={16} /> Create invoice
            </Link>
          }
        />
      ) : (
        <div className="space-y-2">
          {invoices.map((invoice) => {
            const client = invoice.clients as unknown as { name: string } | null;
            return (
              <Link key={invoice.id} href={`/invoices/${invoice.id}`}>
                <Card hover padding="sm" as="article">
                  <div className="flex items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-warm-900">{client?.name ?? "Unknown"}</p>
                      <p className="text-xs text-warm-600">{formatDate(invoice.created_at)}</p>
                    </div>
                    <Badge variant={statusVariant[invoice.status] ?? "default"}>{invoice.status}</Badge>
                    <p className="text-sm font-bold currency text-warm-900 shrink-0">${invoice.total.toFixed(2)}</p>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
