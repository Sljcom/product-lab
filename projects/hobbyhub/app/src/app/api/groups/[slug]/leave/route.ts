import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface RouteParams {
  params: Promise<{ slug: string }>;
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

  const { data: group } = await supabase
    .from("groups")
    .select("id, organizer_id")
    .eq("slug", slug)
    .single();

  if (!group) {
    return NextResponse.json({ error: "Group not found" }, { status: 404 });
  }

  if (group.organizer_id === user.id) {
    return NextResponse.json(
      { error: "Organizer cannot leave their own group. Transfer ownership or delete the group." },
      { status: 400 }
    );
  }

  const { error } = await supabase
    .from("group_members")
    .delete()
    .eq("group_id", group.id)
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: "Failed to leave group" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
