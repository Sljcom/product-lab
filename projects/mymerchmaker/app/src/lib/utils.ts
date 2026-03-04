export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function generateSessionId(): string {
  if (typeof window === "undefined") return crypto.randomUUID();
  const stored = sessionStorage.getItem("mmm_session_id");
  if (stored) return stored;
  const id = crypto.randomUUID();
  sessionStorage.setItem("mmm_session_id", id);
  return id;
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1) + "\u2026";
}
