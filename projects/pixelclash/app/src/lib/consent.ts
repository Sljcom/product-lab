export type ConsentCategory = "analytics" | "marketing" | "preferences";

export interface ConsentState {
  essential: true; // always true
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  decidedAt: string | null;
}

const CONSENT_KEY = "pixelclash_consent";

const DEFAULT_CONSENT: ConsentState = {
  essential: true,
  analytics: false,
  marketing: false,
  preferences: false,
  decidedAt: null,
};

export function getConsent(): ConsentState {
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) return DEFAULT_CONSENT;
    return JSON.parse(stored) as ConsentState;
  } catch {
    return DEFAULT_CONSENT;
  }
}

export function setConsent(consent: Omit<ConsentState, "essential" | "decidedAt">): void {
  const state: ConsentState = {
    essential: true,
    ...consent,
    decidedAt: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function hasConsent(category: ConsentCategory): boolean {
  return getConsent()[category];
}

export function hasDecided(): boolean {
  return getConsent().decidedAt !== null;
}

export function clearConsent(): void {
  localStorage.removeItem(CONSENT_KEY);
}

export function acceptAll(): void {
  setConsent({ analytics: true, marketing: true, preferences: true });
}

export function rejectAll(): void {
  setConsent({ analytics: false, marketing: false, preferences: false });
}
