import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function capitalize(text: string): string {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

export function titleCase(text: string): string {
  return text
    .split(" ")
    .map((word) => capitalize(word))
    .join(" ");
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i];
    const item = shuffled[j];
    if (temp !== undefined && item !== undefined) {
      shuffled[i] = item;
      shuffled[j] = temp;
    }
  }
  return shuffled;
}

export function pickRandom<T>(array: T[], count: number): T[] {
  const shuffled = shuffleArray(array);
  return shuffled.slice(0, count);
}

export function getMonthGenerationKey(): string {
  const now = new Date();
  return `pp-gen-${now.getFullYear()}-${now.getMonth() + 1}`;
}

export function getAnonymousGenerationCount(): number {
  try {
    const key = getMonthGenerationKey();
    const stored = localStorage.getItem(key);
    return stored ? parseInt(stored, 10) : 0;
  } catch {
    return 0;
  }
}

export function incrementAnonymousGenerationCount(): void {
  try {
    const key = getMonthGenerationKey();
    const count = getAnonymousGenerationCount();
    localStorage.setItem(key, String(count + 1));
  } catch {
    // localStorage unavailable (SSR or private mode)
  }
}
