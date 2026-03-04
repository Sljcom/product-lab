import type { ContentCategory } from "@/types";
import { lookupCategory } from "@/lib/domain-map";
import { getCategoryOverrides } from "./storage";

export function extractDomain(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (
      parsed.protocol !== "http:" &&
      parsed.protocol !== "https:"
    ) {
      return null;
    }
    return parsed.hostname;
  } catch {
    return null;
  }
}

export async function categorize(url: string): Promise<{
  domain: string;
  category: ContentCategory;
} | null> {
  const domain = extractDomain(url);
  if (!domain) return null;

  // Check user overrides first
  const overrides = await getCategoryOverrides();
  const override = overrides[domain];
  if (override) {
    return { domain, category: override };
  }

  // Check without www
  if (domain.startsWith("www.")) {
    const withoutWww = domain.slice(4);
    const overrideNoWww = overrides[withoutWww];
    if (overrideNoWww) {
      return { domain, category: overrideNoWww };
    }
  }

  // Fall back to default domain map
  const category = lookupCategory(domain);
  return { domain, category };
}
