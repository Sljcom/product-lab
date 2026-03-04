import type { BrandKit } from "./types";
import type { AestheticTag } from "@/types/supabase";

export interface ShareableKitData {
  colors: { hex: string; role: string }[];
  pairingId: string | null;
  aestheticTag: AestheticTag | null;
  brandName: string;
}

export function encodeKitToUrl(kit: BrandKit): string {
  const data: ShareableKitData = {
    colors: kit.colors.map((c) => ({ hex: c.hex, role: c.role })),
    pairingId: kit.selectedPairing?.id ?? null,
    aestheticTag: kit.aestheticTag,
    brandName: kit.brandName,
  };

  const encoded = btoa(encodeURIComponent(JSON.stringify(data)));
  const url = new URL(window.location.origin + "/kit");
  url.searchParams.set("k", encoded);
  return url.toString();
}

export function decodeKitFromUrl(): ShareableKitData | null {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get("k");
  if (!encoded) return null;

  try {
    const json = decodeURIComponent(atob(encoded));
    return JSON.parse(json) as ShareableKitData;
  } catch {
    return null;
  }
}
