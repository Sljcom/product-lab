import { useState, useEffect } from "react";
import type { ContentCategory } from "@/types";

interface CurrentSite {
  domain: string | null;
  category: ContentCategory | null;
}

export function useCurrentSite(): CurrentSite {
  const [site, setSite] = useState<CurrentSite>({
    domain: null,
    category: null,
  });

  useEffect(() => {
    chrome.runtime
      .sendMessage({ type: "GET_CURRENT_TAB_INFO" })
      .then((response: CurrentSite | undefined) => {
        if (response) {
          setSite(response);
        }
      })
      .catch(() => {
        // Extension context may not be available
      });
  }, []);

  return site;
}
