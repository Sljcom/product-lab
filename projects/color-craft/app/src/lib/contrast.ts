import type { RGB, ContrastResult } from "@/types/palette";
import { hexToRgb } from "./colors";

function relativeLuminance(rgb: RGB): number {
  const linearize = (val: number) => {
    const srgb = val / 255;
    return srgb <= 0.03928
      ? srgb / 12.92
      : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };

  const r = linearize(rgb.r);
  const g = linearize(rgb.g);
  const b = linearize(rgb.b);

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hexToRgb(hex1));
  const l2 = relativeLuminance(hexToRgb(hex2));

  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function checkContrast(hex1: string, hex2: string): ContrastResult {
  const ratio = contrastRatio(hex1, hex2);

  return {
    ratio,
    aa: ratio >= 4.5,
    aaa: ratio >= 7,
    aaLarge: ratio >= 3,
    aaaLarge: ratio >= 4.5,
  };
}

export function contrastLabel(result: ContrastResult): string {
  if (result.aaa) return "AAA";
  if (result.aa) return "AA";
  if (result.aaLarge) return "AA Large";
  return "Fail";
}

export function suggestAccessibleColor(
  targetHex: string,
  backgroundHex: string,
  targetRatio: number = 4.5
): string {
  const bgLum = relativeLuminance(hexToRgb(backgroundHex));
  const targetRgb = hexToRgb(targetHex);

  const adjustBrightness = (rgb: RGB, factor: number): RGB => ({
    r: Math.round(Math.min(255, Math.max(0, rgb.r * factor))),
    g: Math.round(Math.min(255, Math.max(0, rgb.g * factor))),
    b: Math.round(Math.min(255, Math.max(0, rgb.b * factor))),
  });

  let factor = 1;
  const step = bgLum > 0.5 ? -0.05 : 0.05;

  for (let i = 0; i < 40; i++) {
    factor += step;
    const adjusted = adjustBrightness(targetRgb, factor);
    const adjLum = relativeLuminance(adjusted);
    const lighter = Math.max(adjLum, bgLum);
    const darker = Math.min(adjLum, bgLum);
    const ratio = (lighter + 0.05) / (darker + 0.05);

    if (ratio >= targetRatio) {
      const toHex = (n: number) =>
        Math.round(n).toString(16).padStart(2, "0");
      return `#${toHex(adjusted.r)}${toHex(adjusted.g)}${toHex(adjusted.b)}`;
    }
  }

  return bgLum > 0.5 ? "#000000" : "#ffffff";
}
