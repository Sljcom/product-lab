import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import EmptyCalendar from "@/components/illustrations/EmptyCalendar";
import { Plus, Calendar as CalendarIcon } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Calendar" };

export default async function CalendarPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Load next 30 days of bookings
  const now = new Date();
  const in30 = new Date();
  in30.setDate(in30.getDate() + 30);

  const { data: bookings } = await supabase
    .from("bookings")
    .select("id, service_type, start_time, end_time, price, status, clients(name)")
    .eq("sitter_id", user.id)
    .gte("start_time", now.toISOString())
    .lte("start_time", in30.toISOString())
    .order("start_time", { ascending: true });

  // Group by date
  const grouped: Record<string, typeof bookings> = {};
  (bookings ?? []).forEach((b) => {
    const dateKey = new Date(b.start_time).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    if (!grouped[dateKey]) grouped[dateKey] = [];
    grouped[dateKey]!.push(b);
  });

  const statusVariant: Record<string, "teal" | "warning" | "success" | "danger"> = {
    upcoming: "teal",
    "in-progress": "warning",
    completed: "success",
    cancelled: "danger",
  };

  const formatTime = (iso: string) => new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Calendar</h1>
          <p className="text-sm text-warm-600 mt-0.5">Next 30 days</p>
        </div>
        <Link href="/bookings/new" className="inline-flex items-center gap-2 bg-teal text-white font-semibold px-3 py-1.5 rounded-xl text-sm hover:bg-teal-dark transition-colors">
          <Plus size={16} /> New booking
        </Link>
      </div>

      {Object.keys(grouped).length === 0 ? (
        <EmptyState
          illustration={<EmptyCalendar />}
          title="No upcoming bookings"
          description="Your schedule is clear for the next 30 days."
          action={
            <Link href="/bookings/new" className="inline-flex items-center gap-2 bg-teal text-white font-semibold px-4 py-2 rounded-xl text-sm hover:bg-teal-dark transition-colors">
              <Plus size={16} /> Schedule a booking
            </Link>
          }
        />
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([date, dayBookings]) => (
            <div key={date}>
              <h2 className="font-bold text-warm-600 text-sm uppercase tracking-wide mb-2">{date}</h2>
              <div className="space-y-2">
                {(dayBookings ?? []).map((booking) => {
                  const client = booking.clients as unknown as { name: string } | null;
                  return (
                    <Link key={booking.id} href={`/bookings/${booking.id}`}>
                      <Card hover padding="sm" as="article">
                        <div className="flex items-center gap-4">
                          <div className="flex flex-col items-center min-w-[44px]">
                            <span className="text-xs text-warm-400">{formatTime(booking.start_time)}</span>
                            <div className="w-px h-4 bg-warm-200 my-0.5" aria-hidden="true" />
                            <span className="text-xs text-warm-400">{formatTime(booking.end_time)}</span>
                          </div>
                          <div className="h-10 w-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                            <CalendarIcon size={18} className="text-teal" aria-hidden="true" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-warm-900 text-sm capitalize">{booking.service_type}</p>
                            <p className="text-xs text-warm-600">{client?.name ?? "—"}</p>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <Badge variant={statusVariant[booking.status] ?? "default"}>{booking.status}</Badge>
                            <p className="text-sm font-bold currency text-warm-900">${booking.price.toFixed(2)}</p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
