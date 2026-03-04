import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Link from "next/link";
import { Calendar, Users, Receipt, Plus, PawPrint } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [clientsRes, bookingsRes, invoicesRes, sitterRes] = await Promise.all([
    supabase.from("clients").select("id", { count: "exact" }).eq("sitter_id", user.id),
    supabase.from("bookings")
      .select("id, status, service_type, start_time, price, clients(name)")
      .eq("sitter_id", user.id)
      .eq("status", "upcoming")
      .order("start_time", { ascending: true })
      .limit(5),
    supabase.from("invoices")
      .select("id, status, total, clients(name)")
      .eq("sitter_id", user.id)
      .eq("status", "sent")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase.from("sitters").select("full_name, business_name, plan").eq("id", user.id).single(),
  ]);

  const clientCount = clientsRes.count ?? 0;
  const upcomingBookings = bookingsRes.data ?? [];
  const unpaidInvoices = invoicesRes.data ?? [];
  const sitter = sitterRes.data;
  const displayName = sitter?.business_name || sitter?.full_name || "Sitter";

  const unpaidTotal = unpaidInvoices.reduce((acc, inv) => acc + (inv.total ?? 0), 0);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Good morning, {displayName.split(" ")[0]}</h1>
        <p className="text-sm text-warm-600 mt-0.5">Here&apos;s your business overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-warm-400 text-xs font-medium uppercase tracking-wide">
            <Users size={14} aria-hidden="true" />
            Clients
          </div>
          <p className="text-3xl font-bold text-warm-900">{clientCount}</p>
        </Card>
        <Card className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-warm-400 text-xs font-medium uppercase tracking-wide">
            <Calendar size={14} aria-hidden="true" />
            Upcoming
          </div>
          <p className="text-3xl font-bold text-warm-900">{upcomingBookings.length}</p>
        </Card>
        <Card className="col-span-2 flex flex-col gap-1">
          <div className="flex items-center gap-2 text-warm-400 text-xs font-medium uppercase tracking-wide">
            <Receipt size={14} aria-hidden="true" />
            Outstanding
          </div>
          <p className="text-3xl font-bold currency text-amber-pro">
            ${unpaidTotal.toFixed(2)}
          </p>
          <p className="text-xs text-warm-400">{unpaidInvoices.length} unpaid invoice{unpaidInvoices.length !== 1 ? "s" : ""}</p>
        </Card>
      </div>

      {/* Upcoming Bookings */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-lg text-warm-900">Upcoming Bookings</h2>
          <Link href="/bookings/new" className="inline-flex items-center gap-1.5 text-sm text-teal font-medium hover:underline">
            <Plus size={14} /> New booking
          </Link>
        </div>
        {upcomingBookings.length === 0 ? (
          <Card className="text-center py-10">
            <PawPrint size={28} className="text-warm-300 mx-auto mb-2" aria-hidden="true" />
            <p className="text-sm text-warm-600">No upcoming bookings.</p>
            <Link href="/bookings/new" className="text-sm text-teal font-medium hover:underline mt-1 inline-block">Schedule one now</Link>
          </Card>
        ) : (
          <div className="space-y-2">
            {upcomingBookings.map((booking) => {
              const client = booking.clients as unknown as { name: string } | null;
              return (
                <Card key={booking.id} padding="sm" as="article" hover>
                  <Link href={`/bookings/${booking.id}`} className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                      <Calendar size={18} className="text-teal" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-warm-900 text-sm truncate">
                        {client?.name ?? "Unknown client"}
                      </p>
                      <p className="text-xs text-warm-600 truncate">{formatDate(booking.start_time)} &bull; {booking.service_type}</p>
                    </div>
                    <p className="text-sm font-bold currency text-warm-900 shrink-0">${booking.price.toFixed(2)}</p>
                  </Link>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-bold text-lg text-warm-900 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { href: "/clients/new", label: "Add Client", icon: Users },
            { href: "/bookings/new", label: "New Booking", icon: Calendar },
            { href: "/invoices/new", label: "Create Invoice", icon: Receipt },
            { href: "/calendar", label: "View Calendar", icon: Calendar },
          ].map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}>
              <Card hover className="flex flex-col items-center gap-2 py-5 text-center">
                <div className="h-10 w-10 rounded-xl bg-teal-50 flex items-center justify-center">
                  <Icon size={18} className="text-teal" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-warm-900">{label}</span>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Unpaid Invoices */}
      {unpaidInvoices.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-lg text-warm-900">Awaiting Payment</h2>
            <Link href="/invoices" className="text-sm text-teal font-medium hover:underline">View all</Link>
          </div>
          <div className="space-y-2">
            {unpaidInvoices.map((inv) => {
              const client = inv.clients as unknown as { name: string } | null;
              return (
                <Card key={inv.id} padding="sm" as="article">
                  <Link href={`/invoices/${inv.id}`} className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-warm-900 text-sm truncate">{client?.name ?? "Unknown"}</p>
                    </div>
                    <Badge variant="warning">Sent</Badge>
                    <p className="text-sm font-bold currency text-amber-pro shrink-0">${inv.total.toFixed(2)}</p>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
