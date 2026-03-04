import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatEventDate } from "@/lib/utils";
import { EVENT_THEMES } from "@/lib/constants";
import type { EventTheme } from "@/lib/constants";
import type { Event, Rsvp, PotluckItem, EventUpdate } from "@/types/database";
import { EventDetails } from "./EventDetails";
import { RsvpSection } from "./RsvpSection";
import { PotluckList } from "./PotluckList";
import { GuestList } from "./GuestList";
import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

interface PageProps {
  params: Promise<{ slug: string }>;
}

interface EventWithRelations extends Event {
  profiles: { name: string; email: string; avatar_url: string | null };
  rsvps: Rsvp[];
  potluck_items: PotluckItem[];
  event_updates: EventUpdate[];
}

async function getEventBySlug(slug: string) {
  const supabase = await createClient();

  const { data } = await supabase
    .from("events")
    .select(
      `
      *,
      profiles:host_id (name, email, avatar_url),
      rsvps (*),
      potluck_items (*),
      event_updates (*)
    `
    )
    .eq("slug", slug)
    .single();

  return data as EventWithRelations | null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    return { title: "Event Not Found" };
  }

  const hostName = event.profiles?.name ?? "Someone";

  return {
    title: event.title,
    description: `${hostName} invites you! ${formatEventDate(event.date_time)}${event.location ? ` at ${event.location}` : ""}`,
    openGraph: {
      title: event.title,
      description: `RSVP now — ${formatEventDate(event.date_time)}`,
      type: "website",
    },
  };
}

export default async function EventPage({ params }: PageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const theme = EVENT_THEMES[event.theme as EventTheme] ?? EVENT_THEMES.casual;
  const rsvps = event.rsvps ?? [];
  const potluckItems = event.potluck_items ?? [];
  const updates = event.event_updates ?? [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div
        className={`bg-gradient-to-br ${theme.bg} px-4 py-16 text-white`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-5xl">{theme.emoji}</span>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{event.title}</h1>
          <p className="mt-2 text-lg opacity-90">
            Hosted by {event.profiles?.name ?? "Someone special"}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-8">
        <EventDetails
          dateTime={event.date_time}
          location={event.location}
          description={event.description}
        />

        {/* Updates */}
        {updates.length > 0 && (
          <div className="mt-6 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Updates</h2>
            {updates.map((update) => (
              <div
                key={update.id}
                className="rounded-lg border border-blue-200 bg-blue-50 p-4"
              >
                <p className="text-sm text-blue-800">{update.message}</p>
                <p className="mt-1 text-xs text-blue-500">
                  {formatEventDate(update.created_at)}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* RSVP Section */}
        <RsvpSection
          eventId={event.id}
          dietaryEnabled={event.dietary_enabled}
          rsvps={rsvps}
        />

        {/* Potluck */}
        {potluckItems.length > 0 && (
          <PotluckList items={potluckItems} eventId={event.id} />
        )}

        {/* Guest List */}
        <GuestList rsvps={rsvps} />

        {/* CTA Footer */}
        <div className="mt-12 rounded-xl bg-white p-6 text-center shadow-sm">
          <p className="text-sm text-gray-500">
            Powered by{" "}
            <Link href="/" className="font-medium text-indigo-600 hover:text-indigo-500">
              {APP_NAME}
            </Link>
          </p>
          <Link
            href="/login"
            className="mt-2 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            Plan your own event &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
