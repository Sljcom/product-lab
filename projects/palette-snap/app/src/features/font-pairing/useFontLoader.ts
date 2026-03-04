import { useEffect, useRef } from "react";
import type { FontPairing } from "./types";

const loadedFonts = new Set<string>();

export function useFontLoader(pairings: FontPairing[]) {
  const loadedRef = useRef<Set<string>>(loadedFonts);

  useEffect(() => {
    for (const pairing of pairings) {
      const fontKey = pairing.id;
      if (loadedRef.current.has(fontKey)) continue;

      // Inject Google Fonts link tags
      const families = [pairing.headingGoogleFont, pairing.bodyGoogleFont];
      const url = `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join("&")}&display=swap`;

      const existing = document.querySelector(`link[data-font-id="${fontKey}"]`);
      if (!existing) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = url;
        link.setAttribute("data-font-id", fontKey);
        document.head.appendChild(link);
      }

      loadedRef.current.add(fontKey);
    }
  }, [pairings]);
}
