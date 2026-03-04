import type { HSL, HarmonyType } from "@/types/palette";
import { hslToHex, hexToHsl, randomHex } from "./colors";

function normalizeHue(h: number): number {
  return ((h % 360) + 360) % 360;
}

function generateHarmonyHues(baseHue: number, type: HarmonyType): number[] {
  switch (type) {
    case "complementary":
      return [baseHue, normalizeHue(baseHue + 180)];
    case "analogous":
      return [
        normalizeHue(baseHue - 30),
        baseHue,
        normalizeHue(baseHue + 30),
      ];
    case "triadic":
      return [
        baseHue,
        normalizeHue(baseHue + 120),
        normalizeHue(baseHue + 240),
      ];
    case "split-complementary":
      return [
        baseHue,
        normalizeHue(baseHue + 150),
        normalizeHue(baseHue + 210),
      ];
    case "tetradic":
      return [
        baseHue,
        normalizeHue(baseHue + 90),
        normalizeHue(baseHue + 180),
        normalizeHue(baseHue + 270),
      ];
    case "monochromatic":
      return [baseHue];
  }
}

export function generateHarmony(
  baseHex: string,
  type: HarmonyType,
  count: number,
  lockedIndices: Set<number> = new Set(),
  existingColors: string[] = []
): string[] {
  const baseHsl = hexToHsl(baseHex);
  const hues = generateHarmonyHues(baseHsl.h, type);

  const result: string[] = [];

  for (let i = 0; i < count; i++) {
    if (lockedIndices.has(i) && existingColors[i]) {
      result.push(existingColors[i]!);
      continue;
    }

    const hueIndex = i % hues.length;
    const hue = hues[hueIndex]!;

    const satVariation = (Math.random() - 0.5) * 20;
    const lightVariation =
      type === "monochromatic"
        ? (i / Math.max(1, count - 1)) * 60 + 15
        : baseHsl.l + (Math.random() - 0.5) * 30;

    const hsl: HSL = {
      h: normalizeHue(hue + (Math.random() - 0.5) * 10),
      s: Math.max(10, Math.min(100, baseHsl.s + satVariation)),
      l: Math.max(10, Math.min(90, lightVariation)),
    };

    result.push(hslToHex(hsl));
  }

  return result;
}

export function generateRandomPalette(
  count: number,
  lockedIndices: Set<number> = new Set(),
  existingColors: string[] = []
): string[] {
  const baseHex = randomHex();
  const types: HarmonyType[] = [
    "complementary",
    "analogous",
    "triadic",
    "split-complementary",
    "monochromatic",
  ];
  const type = types[Math.floor(Math.random() * types.length)]!;
  return generateHarmony(baseHex, type, count, lockedIndices, existingColors);
}
