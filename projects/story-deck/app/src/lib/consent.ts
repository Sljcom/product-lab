const CONSENT_KEY = "storydeck_cookie_consent";
const CONSENT_DATE_KEY = "storydeck_cookie_consent_date";

export type ConsentState = "accepted" | "rejected" | null;

export function getConsent(): ConsentState {
  const value = localStorage.getItem(CONSENT_KEY);
  if (value === "accepted" || value === "rejected") return value;
  return null;
}

export function setConsent(state: "accepted" | "rejected"): void {
  localStorage.setItem(CONSENT_KEY, state);
  localStorage.setItem(CONSENT_DATE_KEY, new Date().toISOString());
}

export function hasConsented(): boolean {
  return getConsent() !== null;
}
