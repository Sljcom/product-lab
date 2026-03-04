import type { Category } from "./types.ts";

const CATEGORY_MAP: Record<string, Category> = {
  // Work
  "docs.google.com": "work",
  "drive.google.com": "work",
  "sheets.google.com": "work",
  "slides.google.com": "work",
  "mail.google.com": "work",
  "calendar.google.com": "work",
  "meet.google.com": "work",
  "outlook.com": "work",
  "outlook.live.com": "work",
  "office.com": "work",
  "teams.microsoft.com": "work",
  "slack.com": "work",
  "app.slack.com": "work",
  "notion.so": "work",
  "linear.app": "work",
  "jira.atlassian.com": "work",
  "confluence.atlassian.com": "work",
  "trello.com": "work",
  "asana.com": "work",
  "monday.com": "work",
  "clickup.com": "work",
  "figma.com": "work",
  "github.com": "work",
  "gitlab.com": "work",
  "bitbucket.org": "work",
  "stackoverflow.com": "work",
  "vercel.com": "work",
  "netlify.com": "work",
  "render.com": "work",
  "supabase.com": "work",
  "firebase.google.com": "work",
  "console.cloud.google.com": "work",
  "console.aws.amazon.com": "work",
  "portal.azure.com": "work",
  "codepen.io": "work",
  "codesandbox.io": "work",
  "replit.com": "work",
  "airtable.com": "work",
  "basecamp.com": "work",
  "miro.com": "work",
  "canva.com": "work",
  "loom.com": "work",
  "zoom.us": "work",
  "dropbox.com": "work",
  "box.com": "work",
  "salesforce.com": "work",
  "hubspot.com": "work",
  "intercom.com": "work",
  "zendesk.com": "work",

  // Social
  "twitter.com": "social",
  "x.com": "social",
  "facebook.com": "social",
  "instagram.com": "social",
  "linkedin.com": "social",
  "reddit.com": "social",
  "old.reddit.com": "social",
  "tiktok.com": "social",
  "snapchat.com": "social",
  "pinterest.com": "social",
  "tumblr.com": "social",
  "mastodon.social": "social",
  "threads.net": "social",
  "bsky.app": "social",
  "discord.com": "social",
  "messenger.com": "social",
  "web.whatsapp.com": "social",
  "web.telegram.org": "social",
  "signal.org": "social",

  // Entertainment
  "youtube.com": "entertainment",
  "netflix.com": "entertainment",
  "hulu.com": "entertainment",
  "disneyplus.com": "entertainment",
  "primevideo.com": "entertainment",
  "hbomax.com": "entertainment",
  "max.com": "entertainment",
  "twitch.tv": "entertainment",
  "crunchyroll.com": "entertainment",
  "spotify.com": "entertainment",
  "open.spotify.com": "entertainment",
  "music.apple.com": "entertainment",
  "soundcloud.com": "entertainment",
  "vimeo.com": "entertainment",
  "dailymotion.com": "entertainment",
  "9gag.com": "entertainment",
  "imgur.com": "entertainment",
  "giphy.com": "entertainment",
  "store.steampowered.com": "entertainment",
  "epicgames.com": "entertainment",
  "itch.io": "entertainment",
  "kongregate.com": "entertainment",

  // News
  "news.google.com": "news",
  "cnn.com": "news",
  "bbc.com": "news",
  "bbc.co.uk": "news",
  "nytimes.com": "news",
  "washingtonpost.com": "news",
  "theguardian.com": "news",
  "reuters.com": "news",
  "apnews.com": "news",
  "techcrunch.com": "news",
  "theverge.com": "news",
  "wired.com": "news",
  "arstechnica.com": "news",
  "engadget.com": "news",
  "mashable.com": "news",
  "news.ycombinator.com": "news",
  "medium.com": "news",
  "substack.com": "news",
  "forbes.com": "news",
  "bloomberg.com": "news",
  "cnbc.com": "news",
  "wsj.com": "news",
  "vice.com": "news",
  "vox.com": "news",
  "buzzfeed.com": "news",

  // Shopping
  "amazon.com": "shopping",
  "amazon.co.uk": "shopping",
  "ebay.com": "shopping",
  "etsy.com": "shopping",
  "walmart.com": "shopping",
  "target.com": "shopping",
  "bestbuy.com": "shopping",
  "aliexpress.com": "shopping",
  "wish.com": "shopping",
  "shopify.com": "shopping",
  "shein.com": "shopping",
  "wayfair.com": "shopping",
  "ikea.com": "shopping",
  "zappos.com": "shopping",
  "nordstrom.com": "shopping",
  "macys.com": "shopping",
  "costco.com": "shopping",
  "homedepot.com": "shopping",
  "lowes.com": "shopping",
  "newegg.com": "shopping",
};

export function classifyDomain(
  domain: string,
  overrides: Record<string, Category>
): Category {
  if (overrides[domain]) {
    return overrides[domain];
  }

  if (CATEGORY_MAP[domain]) {
    return CATEGORY_MAP[domain];
  }

  // Check if a parent domain matches (e.g., "www.reddit.com" → "reddit.com")
  const parts = domain.split(".");
  if (parts.length > 2) {
    const parentDomain = parts.slice(-2).join(".");
    if (overrides[parentDomain]) {
      return overrides[parentDomain];
    }
    if (CATEGORY_MAP[parentDomain]) {
      return CATEGORY_MAP[parentDomain];
    }
  }

  return "other";
}

export function extractDomain(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (
      parsed.protocol !== "http:" &&
      parsed.protocol !== "https:"
    ) {
      return null;
    }
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
