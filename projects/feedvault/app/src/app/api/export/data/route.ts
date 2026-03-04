import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [
    { data: profile },
    { data: feeds },
    { data: articles },
    { data: bookmarks },
    { data: collections },
    { data: collectionItems },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("feeds").select("*").eq("user_id", user.id),
    supabase
      .from("articles")
      .select("*")
      .eq("user_id", user.id)
      .or("is_bookmarked.eq.true,is_read_later.eq.true"),
    supabase.from("bookmarks").select("*").eq("user_id", user.id),
    supabase.from("collections").select("*").eq("user_id", user.id),
    supabase
      .from("collection_items")
      .select("*, collection:collections!inner(user_id)")
      .eq("collection.user_id", user.id),
  ]);

  const exportData = {
    exported_at: new Date().toISOString(),
    version: "1.0",
    profile,
    feeds,
    articles,
    bookmarks,
    collections,
    collection_items: collectionItems,
  };

  const date = new Date().toISOString().split("T")[0];
  return new NextResponse(JSON.stringify(exportData, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="feedvault-export-${date}.json"`,
    },
  });
}
