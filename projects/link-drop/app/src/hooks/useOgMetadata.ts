import { useState, useCallback } from "react";
import { extractDomain } from "@/lib/utils";
import type { OgMetadata } from "@/types/drop";

const IS_DEMO = import.meta.env.VITE_DEMO_MODE === "true";

export function useOgMetadata() {
  const [loading, setLoading] = useState(false);
  const [metadata, setMetadata] = useState<OgMetadata | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchMetadata = useCallback(async (url: string) => {
    setLoading(true);
    setError(null);

    if (IS_DEMO) {
      // Simulate a delay and return mock metadata
      await new Promise((r) => setTimeout(r, 800));
      const domain = extractDomain(url);
      const result: OgMetadata = {
        title: `Page from ${domain}`,
        description: `A link saved from ${domain}. Edit the title and description to your liking.`,
        image: null,
        favicon: `https://www.google.com/s2/favicons?domain=${domain}&sz=64`,
        domain,
      };
      setMetadata(result);
      setLoading(false);
      return result;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/og-metadata`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url }),
        }
      );
      if (!res.ok) throw new Error("Failed to fetch metadata");
      const data = (await res.json()) as OgMetadata;
      setMetadata(data);
      setLoading(false);
      return data;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch metadata";
      setError(msg);
      setLoading(false);
      // Return basic fallback
      const fallback: OgMetadata = {
        title: url,
        description: "",
        image: null,
        favicon: null,
        domain: extractDomain(url),
      };
      setMetadata(fallback);
      return fallback;
    }
  }, []);

  const reset = useCallback(() => {
    setMetadata(null);
    setError(null);
    setLoading(false);
  }, []);

  return { metadata, loading, error, fetchMetadata, reset };
}
