import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { EventCard } from "./EventCard";
import type { Event } from "@/types/database";

interface EventWithRsvps extends Event {
  rsvps: { id: string; status: string }[];
}

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data } = await supabase
    .from("events")
    .select(
      `
      *,
      rsvps (id, status)
    `
    )
    .eq("host_id", user.id)
    .order("date_time", { ascending: true })
    .returns<EventWithRsvps[]>();

  const events = data ?? [];
  const upcomingEvents = events.filter((e) => new Date(e.date_time) >= new Date());
  const pastEvents = events.filter((e) => new Date(e.date_time) < new Date());

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Your Events</h1>
          <p className="mt-1 text-sm text-gray-500">
            {events.length} event{events.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <Link href="/dashboard/new">
          <Button>Create Event</Button>
        </Link>
      </div>

      {/* Upcoming Events */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Upcoming</h2>
        {upcomingEvents.length === 0 ? (
          <div className="mt-4 rounded-xl border-2 border-dashed border-gray-200 p-8 text-center">
            <p className="text-gray-500">No upcoming events yet.</p>
            <Link href="/dashboard/new">
              <Button className="mt-4" variant="secondary">
                Create Your First Event
              </Button>
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                goingCount={event.rsvps.filter((r) => r.status === "going").length}
              />
            ))}
          </div>
        )}
      </section>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-gray-500">Past Events</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pastEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                goingCount={event.rsvps.filter((r) => r.status === "going").length}
                isPast
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
