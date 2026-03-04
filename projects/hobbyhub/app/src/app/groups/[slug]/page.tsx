import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { GroupHeader } from "./GroupHeader";
import { EventList } from "./EventList";
import { MemberPreview } from "./MemberPreview";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: group } = await supabase
    .from("groups")
    .select("name, description, category, location, member_count")
    .eq("slug", slug)
    .single();

  if (!group) {
    return { title: "Group Not Found" };
  }

  return {
    title: group.name,
    description:
      group.description ??
      `${group.name} — a ${group.category} group in ${group.location} with ${group.member_count} members.`,
    openGraph: {
      title: group.name,
      description:
        group.description ??
        `Join ${group.name} — ${group.category} in ${group.location}`,
    },
  };
}

export default async function GroupPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: group } = await supabase
    .from("groups")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!group) {
    notFound();
  }

  // Fetch upcoming events
  const { data: events } = await supabase
    .from("events")
    .select("*")
    .eq("group_id", group.id)
    .gte("starts_at", new Date().toISOString())
    .order("starts_at", { ascending: true })
    .limit(10);

  // Fetch members (preview — first 5)
  const { data: members } = await supabase
    .from("group_members")
    .select("*, profiles(*)")
    .eq("group_id", group.id)
    .order("joined_at", { ascending: true })
    .limit(5);

  // Get current user membership status
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let membership: { role: string } | null = null;
  if (user) {
    const { data: mem } = await supabase
      .from("group_members")
      .select("role")
      .eq("group_id", group.id)
      .eq("user_id", user.id)
      .single();
    membership = mem;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <GroupHeader
        group={group}
        isMember={!!membership}
        isOrganizer={membership?.role === "organizer"}
        slug={slug}
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Upcoming Events
            </h2>
            {events && events.length > 0 ? (
              <EventList events={events} slug={slug} />
            ) : (
              <p className="mt-3 text-sm text-gray-500">
                No upcoming events yet.
                {membership?.role === "organizer" &&
                  " Create one to get your group going!"}
              </p>
            )}
          </section>

          {group.description && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold text-gray-900">About</h2>
              <p className="mt-2 whitespace-pre-line text-sm text-gray-600">
                {group.description}
              </p>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Details</h3>
            <dl className="mt-2 space-y-2 text-sm">
              <div>
                <dt className="text-gray-500">Category</dt>
                <dd>
                  <Badge>{group.category}</Badge>
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">Location</dt>
                <dd className="text-gray-900">{group.location}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Created</dt>
                <dd className="text-gray-900">{formatDate(group.created_at)}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Visibility</dt>
                <dd className="text-gray-900">
                  {group.is_public ? "Public" : "Private"}
                </dd>
              </div>
            </dl>
          </div>

          <MemberPreview
            members={members ?? []}
            totalCount={group.member_count}
            slug={slug}
          />
        </aside>
      </div>
    </div>
  );
}
