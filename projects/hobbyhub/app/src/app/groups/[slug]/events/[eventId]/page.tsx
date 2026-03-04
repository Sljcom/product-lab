import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDateTime, formatDate, formatTime } from "@/lib/utils";
import type { Database, RsvpStatus } from "@/types/database";
import { RsvpButtons } from "./RsvpButtons";
import { AttendeeList } from "./AttendeeList";

type Group = Database["public"]["Tables"]["groups"]["Row"];
type Event = Database["public"]["Tables"]["events"]["Row"];
type Profile = Database["public"]["Tables"]["profiles"]["Row"];
type RsvpWithProfile = Database["public"]["Tables"]["rsvps"]["Row"] & {
  profiles: Profile | null;
};

interface PageProps {
  params: Promise<{ slug: string; eventId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, eventId } = await params;
  const supabase = await createClient();

  const { data: groupMeta } = await supabase
    .from("groups")
    .select("id, name")
    .eq("slug", slug)
    .single();

  const group = groupMeta as Pick<Group, "id" | "name"> | null;

  if (!group) {
    return { title: "Event Not Found" };
  }

  const { data: eventMeta } = await supabase
    .from("events")
    .select("title, description, starts_at, location_name")
    .eq("id", eventId)
    .eq("group_id", group.id)
    .single();

  const event = eventMeta as Pick<Event, "title" | "description" | "starts_at" | "location_name"> | null;

  if (!event) {
    return { title: "Event Not Found" };
  }

  const description =
    event.description ??
    `${event.title} on ${formatDate(event.starts_at)}${
      event.location_name ? ` at ${event.location_name}` : ""
    } — hosted by ${group.name}`;

  return {
    title: `${event.title} | ${group.name}`,
    description,
    openGraph: {
      title: event.title,
      description,
    },
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug, eventId } = await params;
  const supabase = await createClient();

  // Fetch group by slug
  const { data: groupData } = await supabase
    .from("groups")
    .select("id, name, slug")
    .eq("slug", slug)
    .single();

  const group = groupData as Pick<Group, "id" | "name" | "slug"> | null;

  if (!group) {
    notFound();
  }

  // Fetch event by id, scoped to group
  const { data: eventData } = await supabase
    .from("events")
    .select("*")
    .eq("id", eventId)
    .eq("group_id", group.id)
    .single();

  const event = eventData as Event | null;

  if (!event) {
    notFound();
  }

  // Fetch RSVPs with profile data
  const { data: rsvps } = await supabase
    .from("rsvps")
    .select("*, profiles(*)")
    .eq("event_id", eventId)
    .order("responded_at", { ascending: true });

  const attendees = (rsvps ?? []) as RsvpWithProfile[];

  // Count RSVPs by status
  const goingCount = attendees.filter(
    (r) => r.status === "going" && !r.waitlisted
  ).length;
  const maybeCount = attendees.filter((r) => r.status === "maybe").length;

  // Check current user auth and membership
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isMember = false;
  let currentRsvpStatus: RsvpStatus | null = null;

  if (user) {
    const { data: membership } = await supabase
      .from("group_members")
      .select("id")
      .eq("group_id", group.id)
      .eq("user_id", user.id)
      .single();

    isMember = !!membership;

    const userRsvp = attendees.find((r) => r.user_id === user.id);
    currentRsvpStatus = userRsvp?.status ?? null;
  }

  const isPast = new Date(event.starts_at) < new Date();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-500">
        <Link href={`/groups/${slug}`} className="hover:text-blue-600">
          {group.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Event</span>
      </nav>

      <Card padding="lg">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{event.title}</h1>
            <p className="mt-1 text-sm text-gray-600">
              {formatDateTime(event.starts_at)}
              {event.ends_at && ` — ${formatTime(event.ends_at)}`}
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            {isPast && <Badge variant="default">Past</Badge>}
            {event.recurrence !== "none" && (
              <Badge variant="info">
                {event.recurrence === "daily" && "Daily"}
                {event.recurrence === "weekly" && "Weekly"}
                {event.recurrence === "biweekly" && "Biweekly"}
                {event.recurrence === "monthly" && "Monthly"}
              </Badge>
            )}
          </div>
        </div>

        {/* Location */}
        {event.location_name && (
          <div className="mt-4">
            <h2 className="text-sm font-medium text-gray-500">Location</h2>
            {event.location_url ? (
              <a
                href={event.location_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm text-blue-600 hover:text-blue-700 hover:underline"
              >
                {event.location_name}
              </a>
            ) : (
              <p className="mt-1 text-sm text-gray-900">{event.location_name}</p>
            )}
          </div>
        )}

        {/* Description */}
        {event.description && (
          <div className="mt-4">
            <h2 className="text-sm font-medium text-gray-500">Description</h2>
            <p className="mt-1 whitespace-pre-line text-sm text-gray-700">
              {event.description}
            </p>
          </div>
        )}

        {/* Capacity & RSVP summary */}
        <div className="mt-6 flex flex-wrap gap-4 border-t border-gray-100 pt-4 text-sm">
          <div>
            <span className="font-medium text-gray-900">{goingCount}</span>{" "}
            <span className="text-gray-500">going</span>
          </div>
          <div>
            <span className="font-medium text-gray-900">{maybeCount}</span>{" "}
            <span className="text-gray-500">maybe</span>
          </div>
          {event.capacity !== null && (
            <div>
              <span className="font-medium text-gray-900">
                {goingCount}/{event.capacity}
              </span>{" "}
              <span className="text-gray-500">spots filled</span>
            </div>
          )}
        </div>

        {/* RSVP Buttons */}
        {!isPast && (
          <div className="mt-6">
            <RsvpButtons
              eventId={eventId}
              slug={slug}
              currentStatus={currentRsvpStatus}
              isMember={isMember}
            />
          </div>
        )}
      </Card>

      {/* Attendee list */}
      <div className="mt-8">
        <AttendeeList attendees={attendees} capacity={event.capacity} />
      </div>
    </div>
  );
}
