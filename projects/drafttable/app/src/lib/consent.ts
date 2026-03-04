export interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

const CONSENT_KEY = "drafttable-cookie-consent";

export function getConsent(): ConsentState | null {
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

export function setConsent(consent: {
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}): void {
  const state: ConsentState = {
    essential: true,
    functional: consent.functional,
    analytics: consent.analytics,
    marketing: consent.marketing,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function hasConsent(category: keyof ConsentState): boolean {
  const consent = getConsent();
  if (!consent) return false;
  return consent[category] === true;
}

export function clearConsent(): void {
  localStorage.removeItem(CONSENT_KEY);
}
