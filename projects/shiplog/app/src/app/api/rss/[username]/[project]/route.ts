import { NextRequest, NextResponse } from "next/server";

interface RouteContext {
  params: Promise<{ username: string; project: string }>;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Demo data — in production, fetch from Supabase
const DEMO_RELEASES = [
  {
    id: "1",
    version: "v2.4.0",
    publishedAt: "2026-02-15T10:00:00Z",
    entries: [
      { category: "feature", content: "Added dark mode support" },
      { category: "fix", content: "Fixed file upload timeout" },
    ],
  },
  {
    id: "2",
    version: "v2.3.1",
    publishedAt: "2026-02-08T14:30:00Z",
    entries: [
      { category: "fix", content: "Resolved authentication loop" },
      { category: "security", content: "Patched XSS vulnerability" },
    ],
  },
];

export async function GET(_request: NextRequest, context: RouteContext) {
  const { username, project: projectSlug } = await context.params;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://shiplog.dev";
  const feedUrl = `${baseUrl}/${username}/${projectSlug}`;

  const items = DEMO_RELEASES.map((release) => {
    const entries = release.entries
      .map((e) => `<li><strong>[${e.category}]</strong> ${escapeXml(e.content)}</li>`)
      .join("\n");

    return `    <item>
      <title>${escapeXml(release.version)}</title>
      <link>${feedUrl}#${encodeURIComponent(release.version)}</link>
      <guid isPermaLink="false">${release.id}</guid>
      <pubDate>${new Date(release.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[<ul>${entries}</ul>]]></description>
    </item>`;
  });

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(projectSlug)} Changelog</title>
    <link>${feedUrl}</link>
    <description>Release notes for ${escapeXml(username)}/${escapeXml(projectSlug)}</description>
    <language>en-us</language>
    <atom:link href="${baseUrl}/api/rss/${username}/${projectSlug}" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
