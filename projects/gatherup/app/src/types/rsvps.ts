export interface GuestIdentity {
  name: string;
  eventId: string;
}

const GUEST_KEY_PREFIX = "gatherup-guest-";

export function getGuestName(eventId: string): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(`${GUEST_KEY_PREFIX}${eventId}`);
}

export function setGuestName(eventId: string, name: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(`${GUEST_KEY_PREFIX}${eventId}`, name);
}
