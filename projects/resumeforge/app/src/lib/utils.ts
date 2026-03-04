import { nanoid } from "nanoid";
import { SESSION_TOKEN_KEY } from "@/types/tailoring";

export function getSessionToken(): string {
  if (typeof window === "undefined") return "";
  let token = localStorage.getItem(SESSION_TOKEN_KEY);
  if (!token) {
    token = nanoid(21);
    localStorage.setItem(SESSION_TOKEN_KEY, token);
  }
  return token;
}

export function getCurrentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

export function isPro(subscription: string): boolean {
  return subscription.startsWith("pro_");
}
