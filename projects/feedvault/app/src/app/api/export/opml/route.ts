import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: feeds } = await supabase
    .from("feeds")
    .select("title, feed_url, url")
    .eq("user_id", user.id)
    .order("title");

  const outlines = (feeds ?? [])
    .map(
      (f) =>
        `  <outline text="${escapeXml(f.title)}" title="${escapeXml(f.title)}" type="rss" xmlUrl="${escapeXml(f.feed_url)}" htmlUrl="${escapeXml(f.url)}"/>`
    )
    .join("\n");

  const opml = `<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>FeedVault Feeds</title>
    <dateCreated>${new Date().toUTCString()}</dateCreated>
  </head>
  <body>
${outlines}
  </body>
</opml>`;

  return new NextResponse(opml, {
    headers: {
      "Content-Type": "text/xml; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"feedvault-feeds.opml\"",
    },
  });
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
