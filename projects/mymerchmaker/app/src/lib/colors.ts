/**
 * Shared color utilities for resolving Printify variant color names
 * to CSS hex values and computing luminance.
 */

/** Map common color names to CSS-compatible hex values. */
export const COLOR_MAP: Record<string, string> = {
  // Basic colors
  black: "#1a1a1a",
  white: "#ffffff",
  red: "#dc2626",
  blue: "#2563eb",
  green: "#16a34a",
  yellow: "#eab308",
  orange: "#ea580c",
  purple: "#9333ea",
  pink: "#ec4899",
  brown: "#92400e",
  grey: "#6b7280",
  gray: "#6b7280",
  navy: "#1e3a5f",
  maroon: "#7f1d1d",
  teal: "#0d9488",
  cyan: "#06b6d4",
  gold: "#ca8a04",
  silver: "#a8a29e",
  beige: "#d4c5a9",
  cream: "#fffdd0",
  ivory: "#fffff0",
  coral: "#f87171",
  salmon: "#fa8072",
  tan: "#d2b48c",
  khaki: "#c3b091",
  olive: "#556b2f",
  mint: "#98f5e1",
  lavender: "#c4b5fd",
  // Common Printify color names
  "dark grey": "#4b5563",
  "dark gray": "#4b5563",
  "light grey": "#d1d5db",
  "light gray": "#d1d5db",
  charcoal: "#36454f",
  "heather grey": "#9ca3af",
  "heather gray": "#9ca3af",
  "sport grey": "#9ca3af",
  "sport gray": "#9ca3af",
  "dark heather": "#6b7280",
  ash: "#b2beb5",
  natural: "#f5f0e8",
  sand: "#c2b280",
  "forest green": "#228b22",
  "dark green": "#14532d",
  "light blue": "#93c5fd",
  "royal blue": "#1d4ed8",
  "baby blue": "#89cff0",
  "sky blue": "#7dd3fc",
  "dark blue": "#1e3a5f",
  "light pink": "#fbb6ce",
  "hot pink": "#ec4899",
  "dark red": "#991b1b",
  burgundy: "#800020",
  wine: "#722f37",
};

/** Try to resolve a color name to a hex value. */
export function resolveColor(colorName: string): string | null {
  const lower = colorName.toLowerCase().trim();
  if (COLOR_MAP[lower]) return COLOR_MAP[lower];

  // Try partial matching — check if any key is contained in the color name
  for (const [key, value] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key)) return value;
  }

  return null;
}

/** Check if a color is light enough to need a visible border. */
export function isLightColor(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.75;
}

/** Check if a color is dark enough for a white check/text icon. */
export function isDarkColor(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}
