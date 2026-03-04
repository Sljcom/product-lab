import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createEventSchema } from "@/lib/validation";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const { slug } = await params;
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);

  const showPast = searchParams.get("past") === "true";
  const page = parseInt(searchParams.get("page") ?? "1", 10);
  const limit = 20;
  const offset = (page - 1) * limit;

  // Get group ID from slug
  const { data: group } = await supabase
    .from("groups")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!group) {
    return NextResponse.json({ error: "Group not found" }, { status: 404 });
  }

  let query = supabase
    .from("events")
    .select("*", { count: "exact" })
    .eq("group_id", group.id)
    .order("starts_at", { ascending: !showPast })
    .range(offset, offset + limit - 1);

  if (showPast) {
    query = query.lt("starts_at", new Date().toISOString());
  } else {
    query = query.gte("starts_at", new Date().toISOString());
  }

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 });
  }

  return NextResponse.json({
    events: data,
    total: count ?? 0,
    page,
    totalPages: Math.ceil((count ?? 0) / limit),
  });
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { slug } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get group and check organizer/co-organizer role
  const { data: group } = await supabase
    .from("groups")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!group) {
    return NextResponse.json({ error: "Group not found" }, { status: 404 });
  }

  const { data: membership } = await supabase
    .from("group_members")
    .select("role")
    .eq("group_id", group.id)
    .eq("user_id", user.id)
    .single();

  if (!membership || !["organizer", "co_organizer"].includes(membership.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const result = createEventSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid input", details: result.error.flatten() },
      { status: 400 }
    );
  }

  const { data: event, error } = await supabase
    .from("events")
    .insert({
      group_id: group.id,
      title: result.data.title,
      description: result.data.description ?? null,
      location_name: result.data.location_name ?? null,
      location_url: result.data.location_url || null,
      starts_at: result.data.starts_at,
      ends_at: result.data.ends_at || null,
      capacity: result.data.capacity ?? null,
      recurrence: result.data.recurrence,
      recurrence_end_date: result.data.recurrence_end_date || null,
      created_by: user.id,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: "Failed to create event" }, { status: 500 });
  }

  return NextResponse.json(event, { status: 201 });
}
