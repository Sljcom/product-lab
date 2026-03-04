import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { Users } from "lucide-react";

export default async function MembersPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: circle } = await supabase
    .from("circles")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!circle) return null;

  const { data: members } = await supabase
    .from("members")
    .select("*, profiles!members_user_id_fkey(id, display_name, avatar_url, bio)")
    .eq("circle_id", circle.id)
    .order("joined_at", { ascending: true });

  if (!members || members.length === 0) {
    return (
      <Card className="text-center">
        <div className="py-8">
          <Users className="mx-auto mb-4 h-12 w-12 text-gray-300" />
          <p className="text-gray-500">No members yet.</p>
        </div>
      </Card>
    );
  }

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Members ({members.length})
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => {
          const profile = member.profiles as { id: string; display_name: string; avatar_url: string | null; bio: string | null } | null;
          if (!profile) return null;

          return (
            <Card key={member.id} padding="sm">
              <div className="flex items-center gap-3">
                <Avatar src={profile.avatar_url} name={profile.display_name} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-medium text-gray-900">{profile.display_name}</p>
                    {member.role === "owner" && <Badge variant="warning">Owner</Badge>}
                    {member.role === "admin" && <Badge variant="success">Admin</Badge>}
                  </div>
                  {profile.bio && (
                    <p className="mt-0.5 truncate text-sm text-gray-500">{profile.bio}</p>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
