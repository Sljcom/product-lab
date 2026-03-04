import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

type CreatorUpdate = Database["public"]["Tables"]["creators"]["Update"];

export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json() as Partial<CreatorUpdate>;
    const allowedKeys: Array<keyof CreatorUpdate> = [
      "display_name", "bio", "monthly_goal", "goal_label",
      "page_theme", "show_supporter_count", "show_recent_supporters",
    ];

    const updateData: Partial<CreatorUpdate> = {};
    for (const key of allowedKeys) {
      if (key in body) {
        (updateData as Record<string, unknown>)[key] = body[key];
      }
    }

    const { error } = await supabase.from("creators").update(updateData).eq("id", user.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { error: creatorError } = await supabase
      .from("creators")
      .delete()
      .eq("id", user.id);

    if (creatorError) {
      return NextResponse.json({ error: creatorError.message }, { status: 500 });
    }

    await supabase.auth.signOut();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
