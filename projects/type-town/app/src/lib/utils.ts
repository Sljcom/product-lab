import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function formatWpm(wpm: number): string {
  return Math.round(wpm).toString();
}

export function formatAccuracy(accuracy: number): string {
  return `${accuracy.toFixed(1)}%`;
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

export function generateGuestName(): string {
  const adjectives = [
    "Swift", "Quick", "Fast", "Speedy", "Rapid", "Nimble", "Fleet",
    "Brisk", "Sharp", "Bold", "Keen", "Zippy", "Snappy", "Deft",
  ];
  const nouns = [
    "Fingers", "Typist", "Racer", "Runner", "Dasher", "Sprinter",
    "Fox", "Falcon", "Arrow", "Bolt", "Streak", "Flash", "Spark",
  ];
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const num = Math.floor(Math.random() * 99) + 1;
  return `${adj}${noun}${num}`;
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function getOrdinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] ?? s[v] ?? s[0] ?? "th");
}

const PLAYER_COLORS = [
  "#7C6DFA", "#22D3A0", "#F06292", "#F5A623",
  "#60A5FA", "#C084FC", "#34D399", "#FB923C",
];

export function getPlayerColor(index: number): string {
  return PLAYER_COLORS[index % PLAYER_COLORS.length] ?? PLAYER_COLORS[0]!;
}
