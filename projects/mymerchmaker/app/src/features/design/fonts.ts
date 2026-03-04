/**
 * Curated Google Fonts for merch design, organized by style.
 *
 * Each font is chosen for readability at merch-relevant sizes and
 * suitability for product printing (t-shirts, mugs, stickers, etc.).
 */

export interface DesignFont {
  family: string;
  category: string;
  /** Weight(s) to load — keeps requests small */
  weights: string;
}

export const FONT_CATEGORIES = [
  "System",
  "Display",
  "Handwritten",
  "Serif",
  "Monospace",
] as const;

export type FontCategory = (typeof FONT_CATEGORIES)[number];

export const DESIGN_FONTS: DesignFont[] = [
  // ── System (always available, no load needed) ──
  { family: "Inter", category: "System", weights: "400;700" },
  { family: "Arial Black", category: "System", weights: "400" },
  { family: "Georgia", category: "System", weights: "400" },
  { family: "Courier New", category: "System", weights: "400" },

  // ── Display (bold, eye-catching — great for headlines & merch) ──
  { family: "Bebas Neue", category: "Display", weights: "400" },
  { family: "Righteous", category: "Display", weights: "400" },
  { family: "Bangers", category: "Display", weights: "400" },
  { family: "Bungee", category: "Display", weights: "400" },
  { family: "Fredoka", category: "Display", weights: "400;600" },
  { family: "Lilita One", category: "Display", weights: "400" },
  { family: "Russo One", category: "Display", weights: "400" },

  // ── Handwritten (playful, personal — great for quotes & gifts) ──
  { family: "Pacifico", category: "Handwritten", weights: "400" },
  { family: "Caveat", category: "Handwritten", weights: "400;700" },
  { family: "Permanent Marker", category: "Handwritten", weights: "400" },
  { family: "Sacramento", category: "Handwritten", weights: "400" },
  { family: "Satisfy", category: "Handwritten", weights: "400" },

  // ── Serif (elegant, classic — great for formal/luxury merch) ──
  { family: "Playfair Display", category: "Serif", weights: "400;700" },
  { family: "Lora", category: "Serif", weights: "400;700" },
  { family: "Cormorant Garamond", category: "Serif", weights: "400;700" },

  // ── Monospace (techy, code — great for gamer/dev merch) ──
  { family: "Space Mono", category: "Monospace", weights: "400;700" },
  { family: "JetBrains Mono", category: "Monospace", weights: "400;700" },
];

/** Set of system fonts that don't need Google Fonts loading */
const SYSTEM_FONTS = new Set(["Inter", "Arial Black", "Georgia", "Courier New", "Comic Sans MS"]);

/** Track which fonts we've already loaded to avoid duplicate requests */
const loadedFonts = new Set<string>();

/**
 * Dynamically load a Google Font by injecting a <link> element.
 * No-ops for system fonts or already-loaded fonts.
 */
export function loadGoogleFont(family: string): void {
  if (SYSTEM_FONTS.has(family)) return;
  if (loadedFonts.has(family)) return;
  if (typeof document === "undefined") return;

  const font = DESIGN_FONTS.find((f) => f.family === family);
  const weights = font?.weights ?? "400";

  const encodedFamily = encodeURIComponent(family).replace(/%20/g, "+");
  const url = `https://fonts.googleapis.com/css2?family=${encodedFamily}:wght@${weights}&display=swap`;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = url;
  document.head.appendChild(link);
  loadedFonts.add(family);
}

/**
 * Get fonts grouped by category, maintaining category order.
 */
export function getFontsByCategory(): Array<{
  category: FontCategory;
  fonts: DesignFont[];
}> {
  return FONT_CATEGORIES.map((category) => ({
    category,
    fonts: DESIGN_FONTS.filter((f) => f.category === category),
  })).filter((group) => group.fonts.length > 0);
}
