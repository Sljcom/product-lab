import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";

  if (q.length < 2) {
    return NextResponse.json({ data: [] });
  }

  const [{ data: articles }, { data: bookmarks }] = await Promise.all([
    supabase
      .from("articles")
      .select("id, title, url, summary")
      .eq("user_id", user.id)
      .or(`title.ilike.%${q}%,summary.ilike.%${q}%`)
      .limit(20),
    supabase
      .from("bookmarks")
      .select("id, title, url, description")
      .eq("user_id", user.id)
      .ilike("title", `%${q}%`)
      .limit(20),
  ]);

  const results = [
    ...(articles ?? []).map((a) => ({ ...a, type: "article" as const, summary: a.summary ?? undefined })),
    ...(bookmarks ?? []).map((b) => ({ ...b, type: "bookmark" as const, summary: b.description ?? undefined })),
  ];

  return NextResponse.json({ data: results });
}
