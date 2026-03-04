import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sanitizeHtml } from "@/lib/rss/sanitize";

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000).toISOString();

  // Fetch feeds due for refresh
  const { data: feeds } = await supabase
    .from("feeds")
    .select("id, user_id, feed_url, title")
    .or(`last_fetched_at.is.null,last_fetched_at.lt.${fifteenMinutesAgo}`)
    .limit(50);

  if (!feeds || feeds.length === 0) {
    return NextResponse.json({ processed: 0, errors: [] });
  }

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const Parser = require("rss-parser") as { new(): {
    parseURL: (url: string) => Promise<{
      items: Array<{
        title?: string;
        link?: string;
        creator?: string;
        content?: string;
        contentSnippet?: string;
        enclosure?: { url?: string };
        isoDate?: string;
      }>;
    }>;
  }};
  const parser = new Parser();

  const errors: string[] = [];
  let processed = 0;

  for (const feed of feeds) {
    try {
      const parsed = await parser.parseURL(feed.feed_url);
      const articles = (parsed.items ?? []).slice(0, 50).map((item) => ({
        feed_id: feed.id,
        user_id: feed.user_id,
        title: item.title ?? "Untitled",
        url: item.link ?? "",
        author: item.creator ?? null,
        content: item.content ? sanitizeHtml(item.content) : null,
        summary: item.contentSnippet?.slice(0, 500) ?? null,
        image_url: item.enclosure?.url ?? null,
        published_at: item.isoDate ?? null,
      })).filter((a) => a.url);

      if (articles.length > 0) {
        await supabase
          .from("articles")
          .upsert(articles, { onConflict: "user_id,url", ignoreDuplicates: true });
      }

      await supabase
        .from("feeds")
        .update({ last_fetched_at: new Date().toISOString(), fetch_error: null })
        .eq("id", feed.id);

      processed++;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      errors.push(`${feed.title}: ${message}`);
      await supabase
        .from("feeds")
        .update({ fetch_error: message })
        .eq("id", feed.id);
    }
  }

  return NextResponse.json({ processed, errors });
}
