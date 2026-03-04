export interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

const CONSENT_KEY = "rf-cookie-consent";

export function getConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

export function setConsent(consent: Omit<ConsentState, "essential" | "timestamp">) {
  const state: ConsentState = {
    essential: true,
    ...consent,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function hasConsent(category: keyof ConsentState): boolean {
  const consent = getConsent();
  if (!consent) return false;
  return consent[category] === true;
}

export function clearConsent() {
  localStorage.removeItem(CONSENT_KEY);
}

export function hasRespondedToConsent(): boolean {
  return getConsent() !== null;
}
