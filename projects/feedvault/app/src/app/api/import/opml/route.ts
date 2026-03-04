import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface OutlineData {
  xmlUrl: string;
  text: string;
  htmlUrl: string;
}

function parseOpml(content: string): OutlineData[] {
  const outlinePattern = /<outline[^>]+>/gi;
  const results: OutlineData[] = [];

  for (const match of content.matchAll(outlinePattern)) {
    const tag = match[0];
    // Only process RSS/Atom outlines
    if (!/type=["']rss["']/i.test(tag) && !/xmlUrl/i.test(tag)) continue;

    const xmlUrl = extractAttr(tag, "xmlUrl");
    if (!xmlUrl) continue;

    const text = extractAttr(tag, "text") ?? extractAttr(tag, "title") ?? xmlUrl;
    const htmlUrl = extractAttr(tag, "htmlUrl") ?? xmlUrl;

    results.push({ xmlUrl, text, htmlUrl });
  }

  return results;
}

function extractAttr(tag: string, attr: string): string | null {
  const pattern = new RegExp(`${attr}=["']([^"']+)["']`, "i");
  return tag.match(pattern)?.[1] ?? null;
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body: unknown = await request.json();
  const { content } = body as { content?: string };
  if (!content) return NextResponse.json({ error: "content is required" }, { status: 400 });

  const outlines = parseOpml(content);
  if (outlines.length === 0) {
    return NextResponse.json({ error: "No feeds found in the OPML file." }, { status: 400 });
  }

  const feeds = outlines.map((o) => ({
    user_id: user.id,
    feed_url: o.xmlUrl,
    url: o.htmlUrl,
    title: o.text,
  }));

  let imported = 0;
  let skipped = 0;

  const chunkSize = 50;
  for (let i = 0; i < feeds.length; i += chunkSize) {
    const chunk = feeds.slice(i, i + chunkSize);
    const { data, error } = await supabase
      .from("feeds")
      .upsert(chunk, { onConflict: "user_id,feed_url", ignoreDuplicates: true })
      .select("id");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    imported += data?.length ?? 0;
    skipped += chunk.length - (data?.length ?? 0);
  }

  return NextResponse.json({ imported, skipped });
}
