import type { HSL } from "@/types/palette";
import { hslToHex } from "./colors";

function dailySeed(date: Date): number {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  let hash = year * 10000 + month * 100 + day;
  hash = ((hash >> 16) ^ hash) * 0x45d9f3b;
  hash = ((hash >> 16) ^ hash) * 0x45d9f3b;
  hash = (hash >> 16) ^ hash;
  return Math.abs(hash);
}

function seededRand(seed: number, index: number): number {
  let s = seed + index * 9973;
  s = ((s >> 16) ^ s) * 0x45d9f3b;
  s = ((s >> 16) ^ s) * 0x45d9f3b;
  s = (s >> 16) ^ s;
  return (Math.abs(s) % 10000) / 10000;
}

export function generateDailyPalette(date: Date = new Date()): string[] {
  const seed = dailySeed(date);
  const baseHue = Math.round(seededRand(seed, 0) * 360);
  const count = 5;
  const colors: string[] = [];

  for (let i = 0; i < count; i++) {
    const hueOffset = seededRand(seed, i * 3 + 1) * 60 - 30;
    const hsl: HSL = {
      h: ((baseHue + Math.round(hueOffset) + i * 45) % 360 + 360) % 360,
      s: Math.round(40 + seededRand(seed, i * 3 + 2) * 50),
      l: Math.round(25 + seededRand(seed, i * 3 + 3) * 50),
    };
    colors.push(hslToHex(hsl));
  }

  return colors;
}

export function formatDateForDaily(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function getPastDailyDates(count: number = 7): Date[] {
  const dates: Date[] = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    dates.push(date);
  }

  return dates;
}
