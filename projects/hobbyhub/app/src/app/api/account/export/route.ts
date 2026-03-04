import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Fetch all user data in parallel
  const [profileResult, membershipsResult, rsvpsResult] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase
      .from("group_members")
      .select("role, joined_at, groups(name, slug, category, location)")
      .eq("user_id", user.id),
    supabase
      .from("rsvps")
      .select("status, responded_at, waitlisted, events(title, starts_at, group_id)")
      .eq("user_id", user.id),
  ]);

  // Fetch groups the user organizes
  const { data: organizedGroups } = await supabase
    .from("groups")
    .select("name, slug, category, location, member_count, created_at")
    .eq("organizer_id", user.id);

  // Fetch events the user created
  const { data: createdEvents } = await supabase
    .from("events")
    .select(
      "title, description, location_name, starts_at, ends_at, capacity, recurrence, created_at"
    )
    .eq("created_by", user.id);

  const exportData = {
    exported_at: new Date().toISOString(),
    user: {
      id: user.id,
      email: user.email,
    },
    profile: profileResult.data,
    group_memberships: membershipsResult.data ?? [],
    organized_groups: organizedGroups ?? [],
    created_events: createdEvents ?? [],
    rsvps: rsvpsResult.data ?? [],
  };

  return new NextResponse(JSON.stringify(exportData, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="hobbyhub-export-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}
