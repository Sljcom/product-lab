import type { PrintifyProduct, PrintifyVariant } from "@/types/product";

/** Get enabled variants, or all variants if none are explicitly enabled. */
export function getEnabledVariants(product: PrintifyProduct): PrintifyVariant[] {
  const enabled = product.variants.filter((v) => v.is_enabled);
  return enabled.length > 0 ? enabled : product.variants;
}

/** Lowest price (in cents) among enabled variants. Returns 0 if no variants. */
export function getMinPrice(product: PrintifyProduct): number {
  const enabled = product.variants.filter((v) => v.is_enabled);
  return enabled.length > 0 ? Math.min(...enabled.map((v) => v.price)) : 0;
}

/** Highest price (in cents) among enabled variants. Returns 0 if no variants. */
export function getMaxPrice(product: PrintifyProduct): number {
  const enabled = product.variants.filter((v) => v.is_enabled);
  return enabled.length > 0 ? Math.max(...enabled.map((v) => v.price)) : 0;
}

/** Extract unique option values (e.g. sizes or colors) from enabled variants. */
export function getUniqueOptions(variants: PrintifyVariant[], key: string): string[] {
  const seen = new Set<string>();
  for (const v of variants) {
    const value = v.options[key];
    if (value) seen.add(value);
  }
  return Array.from(seen);
}

/** Strip HTML tags from a string. Uses DOM on client, regex fallback on server. */
export function stripHtml(html: string): string {
  if (typeof document !== "undefined") {
    const el = document.createElement("div");
    el.innerHTML = html;
    return el.textContent ?? "";
  }
  return html.replace(/<[^>]*>/g, "");
}
