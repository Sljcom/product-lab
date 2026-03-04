interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

const CONSENT_KEY = "polyduel-cookie-consent";

export function getConsent(): ConsentState | null {
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;
  return JSON.parse(stored) as ConsentState;
}

export function setConsent(consent: { functional: boolean; analytics: boolean }) {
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
