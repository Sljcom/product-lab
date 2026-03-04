import { PLAYER_COLORS } from "./constants";

export function generateRoomCode(gameName: string): string {
  const prefix = gameName
    .replace(/[^a-zA-Z]/g, "")
    .substring(0, 5)
    .toUpperCase();
  const suffix = Math.floor(1000 + Math.random() * 9000).toString();
  return `${prefix || "GAME"}-${suffix}`;
}

export function getSessionId(): string {
  const key = "boardbuddy-session-id";
  let sessionId = sessionStorage.getItem(key);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem(key, sessionId);
  }
  return sessionId;
}

export function getNextColor(usedColors: string[]): string {
  const available = PLAYER_COLORS.filter((c) => !usedColors.includes(c));
  return available[0] ?? PLAYER_COLORS[Math.floor(Math.random() * PLAYER_COLORS.length)]!;
}

export function formatScore(value: number): string {
  if (value >= 0) return `${value}`;
  return `${value}`;
}

export function ordinalSuffix(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10]! ?? s[v]! ?? s[0]!);
}

export function getShareUrl(roomCode: string): string {
  return `${window.location.origin}/join/${roomCode}`;
}

export function classNames(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
