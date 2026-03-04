import { LOCAL_STORAGE_CONSENT_KEY } from "./constants";

export interface ConsentState {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export function getConsent(): ConsentState | null {
  const stored = localStorage.getItem(LOCAL_STORAGE_CONSENT_KEY);
  if (!stored) return null;
  return JSON.parse(stored) as ConsentState;
}

export function setConsent(consent: Omit<ConsentState, "essential" | "timestamp">): void {
  const state: ConsentState = {
    essential: true,
    analytics: consent.analytics,
    marketing: consent.marketing,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(LOCAL_STORAGE_CONSENT_KEY, JSON.stringify(state));
}

export function hasConsented(): boolean {
  return getConsent() !== null;
}
