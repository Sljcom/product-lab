import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function DELETE() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Delete RSVPs for events created by this user (cleanup before event deletion)
  const { data: userEvents } = await supabase
    .from("events")
    .select("id")
    .eq("created_by", user.id);

  if (userEvents && userEvents.length > 0) {
    const eventIds = userEvents.map((e) => e.id);
    await supabase.from("rsvps").delete().in("event_id", eventIds);
  }

  // Delete user's own RSVPs
  await supabase.from("rsvps").delete().eq("user_id", user.id);

  // Delete events created by this user
  await supabase.from("events").delete().eq("created_by", user.id);

  // Delete group memberships
  await supabase.from("group_members").delete().eq("user_id", user.id);

  // Delete groups organized by this user (cascade will handle group_members for those groups)
  await supabase.from("groups").delete().eq("organizer_id", user.id);

  // Delete profile (cascading deletes handle any remaining references)
  const { error: profileError } = await supabase
    .from("profiles")
    .delete()
    .eq("id", user.id);

  if (profileError) {
    return NextResponse.json(
      { error: "Failed to delete account data" },
      { status: 500 }
    );
  }

  // Sign out the user
  await supabase.auth.signOut();

  return NextResponse.json({ success: true });
}
