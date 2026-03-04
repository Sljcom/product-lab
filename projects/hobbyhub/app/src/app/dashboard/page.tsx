import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { formatDate, formatTime } from "@/lib/utils";
import type { Database, MemberRole, RsvpStatus } from "@/types/database";

export const metadata: Metadata = {
  title: "Dashboard",
};

type Group = Database["public"]["Tables"]["groups"]["Row"];
type GroupMember = Database["public"]["Tables"]["group_members"]["Row"];
type Event = Database["public"]["Tables"]["events"]["Row"];

interface MembershipWithGroup extends GroupMember {
  groups: Group | null;
}

interface EventWithGroupAndRsvp extends Event {
  groups: Pick<Group, "name" | "slug"> | null;
  rsvps: Pick<Database["public"]["Tables"]["rsvps"]["Row"], "status">[];
}

function getRoleBadgeVariant(role: MemberRole): "success" | "info" | "default" {
  switch (role) {
    case "organizer":
      return "success";
    case "co_organizer":
      return "info";
    default:
      return "default";
  }
}

function formatRoleName(role: MemberRole): string {
  switch (role) {
    case "organizer":
      return "Organizer";
    case "co_organizer":
      return "Co-organizer";
    default:
      return "Member";
  }
}

function getRsvpBadgeVariant(status: RsvpStatus): "success" | "warning" | "danger" {
  switch (status) {
    case "going":
      return "success";
    case "maybe":
      return "warning";
    case "not_going":
      return "danger";
  }
}

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth?redirect=/dashboard");
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("name, avatar_url")
    .eq("id", user.id)
    .single();

  // Fetch all groups where user is a member (with group details)
  const { data: memberships } = await supabase
    .from("group_members")
    .select("*, groups(*)")
    .eq("user_id", user.id)
    .order("joined_at", { ascending: true });

  const typedMemberships = (memberships ?? []) as MembershipWithGroup[];

  const organizedGroups = typedMemberships.filter(
    (m) => m.role === "organizer" || m.role === "co_organizer"
  );
  const memberGroups = typedMemberships.filter((m) => m.role === "member");

  // Fetch upcoming events across all user's groups
  const groupIds = typedMemberships
    .map((m) => m.group_id)
    .filter(Boolean);

  let upcomingEvents: EventWithGroupAndRsvp[] = [];

  if (groupIds.length > 0) {
    const { data: events } = await supabase
      .from("events")
      .select("*, groups(name, slug), rsvps(status)")
      .in("group_id", groupIds)
      .gte("starts_at", new Date().toISOString())
      .order("starts_at", { ascending: true })
      .eq("rsvps.user_id", user.id)
      .limit(10);

    upcomingEvents = (events ?? []) as EventWithGroupAndRsvp[];
  }

  const hasGroups = typedMemberships.length > 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Avatar
          name={profile?.name ?? user.email ?? "User"}
          imageUrl={profile?.avatar_url}
          size="lg"
        />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back{profile?.name ? `, ${profile.name}` : ""}
          </h1>
          <p className="text-sm text-gray-500">
            Here is what is happening across your groups.
          </p>
        </div>
      </div>

      {!hasGroups ? (
        /* Empty state */
        <Card className="mt-8 text-center">
          <div className="py-8">
            <h2 className="text-lg font-semibold text-gray-900">
              You have not joined any groups yet
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Create a group or browse existing ones to get started.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/groups/new">
                <Button>Create a Group</Button>
              </Link>
              <Link href="/groups">
                <Button variant="outline">Browse Groups</Button>
              </Link>
            </div>
          </div>
        </Card>
      ) : (
        <div className="mt-8 space-y-8">
          {/* Groups I Organize */}
          {organizedGroups.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-gray-900">
                Groups I Organize
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {organizedGroups.map((membership) => {
                  const group = membership.groups;
                  if (!group) return null;
                  return (
                    <Link
                      key={membership.id}
                      href={`/groups/${group.slug}`}
                    >
                      <Card className="transition-shadow hover:shadow-md" padding="sm">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0 flex-1">
                            <h3 className="truncate font-medium text-gray-900">
                              {group.name}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {group.member_count} member
                              {group.member_count !== 1 ? "s" : ""} &middot;{" "}
                              {group.location}
                            </p>
                          </div>
                          <Badge variant={getRoleBadgeVariant(membership.role)}>
                            {formatRoleName(membership.role)}
                          </Badge>
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Groups I'm In */}
          {memberGroups.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-gray-900">
                Groups I am In
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {memberGroups.map((membership) => {
                  const group = membership.groups;
                  if (!group) return null;
                  return (
                    <Link
                      key={membership.id}
                      href={`/groups/${group.slug}`}
                    >
                      <Card className="transition-shadow hover:shadow-md" padding="sm">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0 flex-1">
                            <h3 className="truncate font-medium text-gray-900">
                              {group.name}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {group.member_count} member
                              {group.member_count !== 1 ? "s" : ""} &middot;{" "}
                              {group.location}
                            </p>
                          </div>
                          <Badge variant="default">
                            {formatRoleName(membership.role)}
                          </Badge>
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Upcoming Events */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Upcoming Events
              </h2>
              <Link href="/groups">
                <Button variant="ghost" size="sm">
                  Browse Groups
                </Button>
              </Link>
            </div>

            {upcomingEvents.length > 0 ? (
              <div className="mt-3 space-y-3">
                {upcomingEvents.map((event) => {
                  const rsvpStatus = event.rsvps?.[0]?.status ?? null;

                  return (
                    <Card key={event.id} padding="sm">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="truncate font-medium text-gray-900">
                              {event.title}
                            </h3>
                            {rsvpStatus && (
                              <Badge variant={getRsvpBadgeVariant(rsvpStatus)}>
                                {rsvpStatus === "going"
                                  ? "Going"
                                  : rsvpStatus === "maybe"
                                    ? "Maybe"
                                    : "Not going"}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-500">
                            {event.groups ? (
                              <Link
                                href={`/groups/${event.groups.slug}`}
                                className="hover:text-blue-600"
                              >
                                {event.groups.name}
                              </Link>
                            ) : (
                              "Unknown group"
                            )}
                            {" "}&middot;{" "}
                            {formatDate(event.starts_at)} at{" "}
                            {formatTime(event.starts_at)}
                          </p>
                        </div>

                        {event.location_name && (
                          <p className="text-sm text-gray-500">
                            {event.location_name}
                          </p>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="mt-3 text-center" padding="lg">
                <p className="text-sm text-gray-500">
                  No upcoming events across your groups.
                </p>
              </Card>
            )}
          </section>

          {/* Quick Actions */}
          <div className="flex gap-3">
            <Link href="/groups/new">
              <Button variant="secondary">Create a Group</Button>
            </Link>
            <Link href="/groups">
              <Button variant="outline">Browse Groups</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
