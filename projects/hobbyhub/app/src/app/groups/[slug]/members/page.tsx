import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import type { MemberRole } from "@/types/database";
import { RemoveMemberButton } from "./RemoveMemberButton";
import { PromoteMemberButton } from "./PromoteMemberButton";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: group } = await supabase
    .from("groups")
    .select("name")
    .eq("slug", slug)
    .single();

  return {
    title: group ? `Members - ${group.name}` : "Members",
  };
}

const roleLabels: Record<MemberRole, string> = {
  organizer: "Organizer",
  co_organizer: "Co-organizer",
  member: "Member",
};

const roleBadgeVariants: Record<MemberRole, "success" | "info" | "default"> = {
  organizer: "success",
  co_organizer: "info",
  member: "default",
};

export default async function MembersPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: group } = await supabase
    .from("groups")
    .select("id, name, slug, organizer_id")
    .eq("slug", slug)
    .single();

  if (!group) {
    notFound();
  }

  const { data: members } = await supabase
    .from("group_members")
    .select("*, profiles(*)")
    .eq("group_id", group.id)
    .order("joined_at", { ascending: true });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isOrganizer = user?.id === group.organizer_id;

  // Sort: organizer first, then co-organizers, then members
  const roleOrder: Record<MemberRole, number> = {
    organizer: 0,
    co_organizer: 1,
    member: 2,
  };

  const sortedMembers = [...(members ?? [])].sort(
    (a, b) => roleOrder[a.role as MemberRole] - roleOrder[b.role as MemberRole]
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        href={`/groups/${slug}`}
        className="text-sm text-blue-600 hover:text-blue-700"
      >
        &larr; Back to {group.name}
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-gray-900">
        Members ({sortedMembers.length})
      </h1>

      {sortedMembers.length === 0 ? (
        <Card className="mt-6 text-center" padding="lg">
          <p className="text-sm text-gray-500">No members yet.</p>
        </Card>
      ) : (
        <div className="mt-6 space-y-3">
          {sortedMembers.map((member) => {
            const profileName = member.profiles?.name ?? "Unknown";
            const profileAvatarUrl = member.profiles?.avatar_url ?? undefined;
            const canManage = isOrganizer && member.role !== "organizer";
            const canPromote =
              isOrganizer && member.role === "member";

            return (
              <Card key={member.id} padding="sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={profileName}
                      imageUrl={profileAvatarUrl}
                    />
                    <div>
                      <p className="font-medium text-gray-900">
                        {profileName}
                      </p>
                      <p className="text-xs text-gray-500">
                        Joined {formatDate(member.joined_at)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant={roleBadgeVariants[member.role as MemberRole]}>
                      {roleLabels[member.role as MemberRole]}
                    </Badge>

                    {canPromote && (
                      <PromoteMemberButton
                        slug={slug}
                        userId={member.user_id}
                        memberName={profileName}
                      />
                    )}

                    {canManage && (
                      <RemoveMemberButton
                        slug={slug}
                        userId={member.user_id}
                        memberName={profileName}
                      />
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
