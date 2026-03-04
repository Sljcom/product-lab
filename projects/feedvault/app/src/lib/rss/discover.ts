// Discover RSS/Atom feed URL from a website URL

import { safeFetch } from "./fetcher";

const RSS_LINK_PATTERN =
  /<link[^>]+type=["'](application\/rss\+xml|application\/atom\+xml)["'][^>]*>/gi;
const HREF_PATTERN = /href=["']([^"']+)["']/i;

export async function discoverFeedUrl(pageUrl: string): Promise<string> {
  // If it already looks like a feed URL, return it directly
  if (
    pageUrl.includes("/feed") ||
    pageUrl.includes("/rss") ||
    pageUrl.endsWith(".xml") ||
    pageUrl.endsWith(".atom")
  ) {
    return pageUrl;
  }

  // Fetch the page and look for <link rel="alternate"> feed tags
  const html = await safeFetch(pageUrl);
  const matches = html.matchAll(RSS_LINK_PATTERN);

  for (const match of matches) {
    const hrefMatch = HREF_PATTERN.exec(match[0]);
    if (hrefMatch?.[1]) {
      const feedUrl = hrefMatch[1];
      // Resolve relative URLs
      try {
        return new URL(feedUrl, pageUrl).toString();
      } catch {
        return feedUrl;
      }
    }
  }

  // Try common feed URL patterns as fallback
  const base = new URL(pageUrl);
  const commonPaths = ["/feed", "/rss", "/feed.xml", "/rss.xml", "/atom.xml"];
  for (const path of commonPaths) {
    try {
      const candidate = new URL(path, base).toString();
      const response = await fetch(candidate, { method: "HEAD" });
      if (response.ok) return candidate;
    } catch {
      // Continue trying
    }
  }

  throw new Error(
    "Could not find a feed at this URL. Please provide the direct feed URL."
  );
}
