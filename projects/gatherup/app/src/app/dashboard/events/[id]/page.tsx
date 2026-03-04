import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { EVENT_THEMES, type EventTheme } from "@/lib/constants";
import { formatEventDate } from "@/lib/utils";
import { RsvpDashboard } from "./RsvpDashboard";
import { PotluckManager } from "./PotluckManager";
import { EventUpdater } from "./EventUpdater";
import { ShareButton } from "./ShareButton";
import { Badge } from "@/components/ui/Badge";
import type { Event, Rsvp, PotluckItem, EventUpdate } from "@/types/database";

interface EventWithRelations extends Event {
  rsvps: Rsvp[];
  potluck_items: PotluckItem[];
  event_updates: EventUpdate[];
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: event } = await supabase
    .from("events")
    .select("title")
    .eq("id", id)
    .single();

  return { title: event?.title ?? "Event" };
}

export default async function EventManagePage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: event } = await supabase
    .from("events")
    .select(
      `
      *,
      rsvps (*),
      potluck_items (*),
      event_updates (*)
    `
    )
    .eq("id", id)
    .eq("host_id", user.id)
    .returns<EventWithRelations[]>()
    .single();

  if (!event) {
    notFound();
  }

  const theme = EVENT_THEMES[event.theme as EventTheme] ?? EVENT_THEMES.casual;
  const rsvps = event.rsvps ?? [];
  const potluckItems = event.potluck_items ?? [];
  const updates = event.event_updates ?? [];

  return (
    <div className="mx-auto max-w-3xl">
      {/* Event Header */}
      <div className={`-mx-6 -mt-6 mb-8 bg-gradient-to-r px-6 py-8 md:-mx-8 md:-mt-8 md:px-8 ${theme.bg}`}>
        <div className="flex items-start justify-between">
          <div className="text-white">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{theme.emoji}</span>
              <h1 className="text-2xl font-bold">{event.title}</h1>
            </div>
            <p className="mt-2 opacity-90">
              {formatEventDate(event.date_time)}
            </p>
            {event.location && (
              <p className="mt-1 opacity-80">{event.location}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={event.status === "upcoming" ? "success" : "default"}>
              {event.status}
            </Badge>
          </div>
        </div>
      </div>

      {/* Share Link */}
      <ShareButton slug={event.slug} />

      {/* RSVP Dashboard */}
      <RsvpDashboard rsvps={rsvps} dietaryEnabled={event.dietary_enabled} />

      {/* Potluck Manager */}
      <PotluckManager items={potluckItems} eventId={event.id} />

      {/* Send Update */}
      <EventUpdater eventId={event.id} updates={updates} />
    </div>
  );
}
