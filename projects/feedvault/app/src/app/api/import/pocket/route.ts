import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body: unknown = await request.json();
  const { content } = body as { content?: string };
  if (!content) return NextResponse.json({ error: "content is required" }, { status: 400 });

  // Parse Pocket HTML: <li><a href="URL" time_added="TIMESTAMP" tags="...">Title</a></li>
  const linkPattern = /<a[^>]+href="([^"]+)"[^>]*>([^<]*)<\/a>/gi;
  const matches = [...content.matchAll(linkPattern)];

  if (matches.length === 0) {
    return NextResponse.json({ error: "No links found in the file. Make sure you uploaded the Pocket HTML export." }, { status: 400 });
  }

  const bookmarks = matches.map((m) => ({
    user_id: user.id,
    url: m[1] ?? "",
    title: ((m[2] ?? "").trim() || m[1]) ?? "",
    favicon_url: null,
  })).filter((b) => b.url.startsWith("http"));

  let imported = 0;
  let skipped = 0;

  // Batch insert in chunks to avoid hitting limits
  const chunkSize = 100;
  for (let i = 0; i < bookmarks.length; i += chunkSize) {
    const chunk = bookmarks.slice(i, i + chunkSize);
    const { data, error } = await supabase
      .from("bookmarks")
      .upsert(chunk, { onConflict: "user_id,url", ignoreDuplicates: true })
      .select("id");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    imported += data?.length ?? 0;
    skipped += chunk.length - (data?.length ?? 0);
  }

  return NextResponse.json({ imported, skipped });
}
