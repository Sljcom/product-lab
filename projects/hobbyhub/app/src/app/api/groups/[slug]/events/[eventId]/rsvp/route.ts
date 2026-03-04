import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { rsvpSchema } from "@/lib/validation";

interface RouteParams {
  params: Promise<{ slug: string; eventId: string }>;
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { slug, eventId } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Verify group exists
  const { data: group } = await supabase
    .from("groups")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!group) {
    return NextResponse.json({ error: "Group not found" }, { status: 404 });
  }

  // Verify membership
  const { data: membership } = await supabase
    .from("group_members")
    .select("id")
    .eq("group_id", group.id)
    .eq("user_id", user.id)
    .single();

  if (!membership) {
    return NextResponse.json({ error: "Must be a group member to RSVP" }, { status: 403 });
  }

  // Verify event exists and belongs to group
  const { data: event } = await supabase
    .from("events")
    .select("id, capacity")
    .eq("id", eventId)
    .eq("group_id", group.id)
    .single();

  if (!event) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }

  const body = await request.json();
  const result = rsvpSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid input", details: result.error.flatten() },
      { status: 400 }
    );
  }

  // Check capacity for "going" RSVPs
  let waitlisted = false;
  if (result.data.status === "going" && event.capacity) {
    const { count } = await supabase
      .from("rsvps")
      .select("*", { count: "exact", head: true })
      .eq("event_id", eventId)
      .eq("status", "going")
      .eq("waitlisted", false);

    if ((count ?? 0) >= event.capacity) {
      waitlisted = true;
    }
  }

  // Upsert RSVP (one per user per event)
  const { data: rsvp, error } = await supabase
    .from("rsvps")
    .upsert(
      {
        event_id: eventId,
        user_id: user.id,
        status: result.data.status,
        responded_at: new Date().toISOString(),
        waitlisted,
      },
      { onConflict: "event_id,user_id" }
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: "Failed to RSVP" }, { status: 500 });
  }

  return NextResponse.json(rsvp);
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { slug, eventId } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { error } = await supabase
    .from("rsvps")
    .delete()
    .eq("event_id", eventId)
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: "Failed to cancel RSVP" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
