export interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

const CONSENT_KEY = "feedvault-cookie-consent";

export function getConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

export function setConsent(
  consent: Omit<ConsentState, "essential" | "timestamp">
): void {
  const state: ConsentState = {
    essential: true,
    ...consent,
    timestamp: new Date().toISOString(),
  };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
  } catch {
    // localStorage unavailable
  }
}

export function acceptAllConsent(): void {
  setConsent({ functional: true, analytics: true, marketing: false });
}

export function rejectAllConsent(): void {
  setConsent({ functional: false, analytics: false, marketing: false });
}

export function hasConsent(category: keyof Omit<ConsentState, "timestamp">): boolean {
  const consent = getConsent();
  if (!consent) return false;
  return consent[category] === true;
}

export function clearConsent(): void {
  try {
    localStorage.removeItem(CONSENT_KEY);
  } catch {
    // localStorage unavailable
  }
}
