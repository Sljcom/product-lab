// RSS/Atom feed parser wrapper
// Note: rss-parser uses CommonJS exports, so we use require

import { sanitizeHtml, stripHtml } from "./sanitize";

interface RssItem {
  title?: string;
  link?: string;
  content?: string;
  contentSnippet?: string;
  pubDate?: string;
  isoDate?: string;
  author?: string;
  enclosure?: { url?: string; type?: string };
}

interface RssFeed {
  title?: string;
  description?: string;
  link?: string;
  items: RssItem[];
}

export interface ParsedArticle {
  title: string;
  url: string;
  content: string | null;
  summary: string | null;
  author: string | null;
  image_url: string | null;
  published_at: string | null;
}

export async function parseFeed(xmlContent: string): Promise<{
  title: string;
  description: string | null;
  articles: ParsedArticle[];
}> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const Parser = require("rss-parser");
  const parser = new Parser({
    timeout: 10000,
    headers: { "User-Agent": "FeedVault/1.0" },
  });

  const feed = (await parser.parseString(xmlContent)) as RssFeed;

  const articles: ParsedArticle[] = (feed.items ?? [])
    .filter((item) => !!item.link)
    .map((item) => {
      const rawContent = item.content ?? item.contentSnippet ?? null;
      const sanitized = rawContent ? sanitizeHtml(rawContent) : null;
      const summary = rawContent
        ? stripHtml(rawContent).slice(0, 500).trim() || null
        : null;

      const imageUrl =
        item.enclosure?.type?.startsWith("image/")
          ? (item.enclosure.url ?? null)
          : null;

      return {
        title: item.title ?? "Untitled",
        url: item.link!,
        content: sanitized,
        summary,
        author: item.author ?? null,
        image_url: imageUrl,
        published_at: item.isoDate ?? item.pubDate ?? null,
      };
    });

  return {
    title: feed.title ?? "Untitled Feed",
    description: feed.description ?? null,
    articles,
  };
}
