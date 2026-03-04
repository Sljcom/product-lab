import { rgbToHsl, rgbToHex } from "./colorUtils";
import type { ExtractedColor, ColorRole } from "./types";

interface RgbColor {
  rgb: [number, number, number];
  hex: string;
}

function scoreForRole(
  _h: number,
  s: number,
  l: number,
  role: ColorRole
): number {
  switch (role) {
    case "primary":
      // High saturation, mid lightness — punchy brand color
      return s * 0.6 + (1 - Math.abs(l - 45) / 45) * 0.4;
    case "secondary":
      // Moderate saturation, slightly different hue
      return s * 0.4 + (1 - Math.abs(l - 50) / 50) * 0.6;
    case "accent":
      // High saturation, warm or vibrant
      return s * 0.8 + (l > 40 && l < 70 ? 0.2 : 0);
    case "neutralLight":
      // Low saturation, high lightness
      return (1 - s / 100) * 0.5 + (l / 100) * 0.5;
    case "neutralDark":
      // Low saturation, low lightness
      return (1 - s / 100) * 0.5 + (1 - l / 100) * 0.5;
  }
}

const ROLE_LABELS: Record<ColorRole, string> = {
  primary: "Primary",
  secondary: "Secondary",
  accent: "Accent",
  neutralLight: "Neutral Light",
  neutralDark: "Neutral Dark",
};

export function assignColorRoles(
  rawColors: [number, number, number][]
): ExtractedColor[] {
  // Convert to objects with HSL
  const colors: (RgbColor & { hsl: [number, number, number] })[] =
    rawColors.slice(0, 7).map(([r, g, b]) => ({
      rgb: [r, g, b],
      hex: rgbToHex(r, g, b),
      hsl: rgbToHsl(r, g, b),
    }));

  const roles: ColorRole[] = [
    "primary",
    "secondary",
    "accent",
    "neutralLight",
    "neutralDark",
  ];
  const assigned = new Set<number>();
  const result: ExtractedColor[] = [];

  for (const role of roles) {
    let bestIdx = -1;
    let bestScore = -Infinity;

    for (let i = 0; i < colors.length; i++) {
      if (assigned.has(i)) continue;
      const [hVal, s, l] = colors[i]!.hsl;
      const score = scoreForRole(hVal, s, l, role);
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    if (bestIdx === -1) bestIdx = 0; // fallback

    const c = colors[bestIdx]!;
    result.push({
      hex: c.hex,
      rgb: c.rgb,
      hsl: c.hsl,
      role,
      label: ROLE_LABELS[role],
    });
    assigned.add(bestIdx);
  }

  return result;
}
