import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatDateTime } from "@/lib/utils";
import { Calendar, MapPin, Plus, Users } from "lucide-react";

export default async function EventsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: circle } = await supabase
    .from("circles")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!circle) return null;

  const { data: { user } } = await supabase.auth.getUser();

  let isMember = false;
  if (user) {
    const { data: member } = await supabase
      .from("members")
      .select("id")
      .eq("circle_id", circle.id)
      .eq("user_id", user.id)
      .single();
    isMember = !!member;
  }

  const now = new Date().toISOString();

  const { data: upcomingEvents } = await supabase
    .from("events")
    .select("*")
    .eq("circle_id", circle.id)
    .gte("starts_at", now)
    .order("starts_at", { ascending: true });

  const { data: pastEvents } = await supabase
    .from("events")
    .select("*")
    .eq("circle_id", circle.id)
    .lt("starts_at", now)
    .order("starts_at", { ascending: false })
    .limit(10);

  // Get RSVP counts for all events
  const allEvents = [...(upcomingEvents ?? []), ...(pastEvents ?? [])];
  const eventIds = allEvents.map((e) => e.id);

  const { data: rsvps } = await supabase
    .from("rsvps")
    .select("event_id, status")
    .in("event_id", eventIds.length > 0 ? eventIds : ["none"]);

  const rsvpCounts = new Map<string, { going: number; maybe: number }>();
  for (const rsvp of rsvps ?? []) {
    const current = rsvpCounts.get(rsvp.event_id) ?? { going: 0, maybe: 0 };
    if (rsvp.status === "going") current.going++;
    else if (rsvp.status === "maybe") current.maybe++;
    rsvpCounts.set(rsvp.event_id, current);
  }

  return (
    <div>
      {isMember && (
        <div className="mb-6 flex justify-end">
          <Link
            href={`/c/${slug}/events/new`}
            className="inline-flex items-center rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Event
          </Link>
        </div>
      )}

      {(!upcomingEvents || upcomingEvents.length === 0) && (!pastEvents || pastEvents.length === 0) ? (
        <Card className="text-center">
          <div className="py-8">
            <Calendar className="mx-auto mb-4 h-12 w-12 text-gray-300" />
            <p className="text-gray-500">No events yet.</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-8">
          {upcomingEvents && upcomingEvents.length > 0 && (
            <div>
              <h2 className="mb-3 text-lg font-semibold text-gray-900">Upcoming</h2>
              <div className="space-y-3">
                {upcomingEvents.map((event) => {
                  const counts = rsvpCounts.get(event.id);
                  return (
                    <Link key={event.id} href={`/c/${slug}/events/${event.id}`}>
                      <Card padding="sm" className="transition-shadow hover:shadow-md">
                        <div className="flex items-start gap-4">
                          <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                            <span className="text-xs font-medium uppercase">
                              {new Date(event.starts_at).toLocaleDateString("en-US", { month: "short" })}
                            </span>
                            <span className="text-lg font-bold leading-tight">
                              {new Date(event.starts_at).getDate()}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-gray-900">{event.title}</h3>
                            <p className="mt-0.5 text-sm text-gray-500">
                              <Calendar className="mr-1 inline h-3.5 w-3.5" />
                              {formatDateTime(event.starts_at)}
                            </p>
                            {event.location && (
                              <p className="mt-0.5 text-sm text-gray-500">
                                <MapPin className="mr-1 inline h-3.5 w-3.5" />
                                {event.location}
                              </p>
                            )}
                            {counts && (counts.going > 0 || counts.maybe > 0) && (
                              <p className="mt-1 text-xs text-gray-400">
                                <Users className="mr-1 inline h-3 w-3" />
                                {counts.going} going{counts.maybe > 0 ? `, ${counts.maybe} maybe` : ""}
                              </p>
                            )}
                          </div>
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {pastEvents && pastEvents.length > 0 && (
            <div>
              <h2 className="mb-3 text-lg font-semibold text-gray-500">Past Events</h2>
              <div className="space-y-3 opacity-60">
                {pastEvents.map((event) => (
                  <Link key={event.id} href={`/c/${slug}/events/${event.id}`}>
                    <Card padding="sm">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-400">
                          <span className="text-sm font-bold">{new Date(event.starts_at).getDate()}</span>
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-gray-700">{event.title}</h3>
                          <p className="text-xs text-gray-400">{formatDateTime(event.starts_at)}</p>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
