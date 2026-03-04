import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function PATCH(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body: unknown = await request.json();
  const updates = body as { display_name?: string };

  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", user.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function DELETE() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const uid = user.id;

  // Delete in FK order
  const tables = [
    "highlights",
    "taggings",
    "tags",
    "collection_items",
    "collections",
    "articles",
    "bookmarks",
    "feeds",
    "profiles",
  ] as const;

  for (const table of tables) {
    const col = table === "profiles" ? "id" : "user_id";
    const { error } = await supabase.from(table).delete().eq(col, uid);
    if (error) {
      return NextResponse.json({ error: `Failed to delete ${table}: ${error.message}` }, { status: 500 });
    }
  }

  // Delete the auth user
  const admin = createAdminClient();
  const { error: authError } = await admin.auth.admin.deleteUser(uid);
  if (authError) {
    return NextResponse.json({ error: authError.message }, { status: 500 });
  }

  return NextResponse.json({ data: { success: true } });
}
