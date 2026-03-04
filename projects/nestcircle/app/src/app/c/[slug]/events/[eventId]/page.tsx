import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import { formatDateTime } from "@/lib/utils";
import { Calendar, MapPin, ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import RsvpSection from "./RsvpSection";

interface PageProps {
  params: Promise<{ slug: string; eventId: string }>;
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug, eventId } = await params;
  const supabase = await createClient();

  const { data: event } = await supabase
    .from("events")
    .select("*, profiles!events_created_by_fkey(display_name, avatar_url)")
    .eq("id", eventId)
    .single();

  if (!event) notFound();

  const creatorArr = event.profiles as unknown as { display_name: string; avatar_url: string | null }[] | null;
  const creator = creatorArr?.[0] ?? null;

  const { data: { user } } = await supabase.auth.getUser();

  const { data: circle } = await supabase
    .from("circles")
    .select("id")
    .eq("slug", slug)
    .single();

  let isMember = false;
  if (user && circle) {
    const { data: member } = await supabase
      .from("members")
      .select("id")
      .eq("circle_id", circle.id)
      .eq("user_id", user.id)
      .single();
    isMember = !!member;
  }

  // Get RSVPs
  const { data: rsvps } = await supabase
    .from("rsvps")
    .select("*, profiles!rsvps_user_id_fkey(display_name, avatar_url)")
    .eq("event_id", eventId);

  // Current user's RSVP
  const userRsvp = user
    ? rsvps?.find((r) => r.user_id === user.id)
    : null;

  const goingCount = rsvps?.filter((r) => r.status === "going").length ?? 0;
  const maybeCount = rsvps?.filter((r) => r.status === "maybe").length ?? 0;

  const isUrl = event.location?.startsWith("http");

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href={`/c/${slug}/events`}
        className="mb-4 inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to events
      </Link>

      <Card>
        <h1 className="text-2xl font-bold text-gray-900">{event.title}</h1>

        <div className="mt-4 space-y-2">
          <p className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4 text-gray-400" />
            {formatDateTime(event.starts_at)}
            {event.ends_at && ` — ${formatDateTime(event.ends_at)}`}
          </p>
          {event.location && (
            <p className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4 text-gray-400" />
              {isUrl ? (
                <a
                  href={event.location}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 hover:underline"
                >
                  Join Meeting <ExternalLink className="ml-1 inline h-3 w-3" />
                </a>
              ) : (
                event.location
              )}
            </p>
          )}
          <p className="text-sm text-gray-500">
            Created by {creator?.display_name}
          </p>
        </div>

        {event.description && (
          <p className="mt-4 text-sm text-gray-700 whitespace-pre-wrap">{event.description}</p>
        )}

        <div className="mt-6 flex gap-4 text-sm">
          <span className="font-medium text-green-700">{goingCount} going</span>
          <span className="font-medium text-amber-700">{maybeCount} maybe</span>
        </div>
      </Card>

      <div className="mt-6">
        <RsvpSection
          eventId={eventId}
          circleSlug={slug}
          currentStatus={userRsvp?.status ?? null}
          isAuthenticated={!!user}
          isMember={isMember}
          rsvps={(rsvps ?? []).map((r) => {
            const profileArr = r.profiles as unknown as { display_name: string; avatar_url: string | null }[] | null;
            const profile = profileArr?.[0] ?? null;
            return {
              id: r.id,
              status: r.status,
              guest_name: r.guest_name,
              user_id: r.user_id,
              profiles: profile,
            };
          })}
        />
      </div>
    </div>
  );
}
