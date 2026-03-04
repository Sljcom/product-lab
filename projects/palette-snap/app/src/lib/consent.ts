export interface ConsentState {
  essential: true;
  analytics: boolean;
  timestamp: string;
}

const CONSENT_KEY = "palette-snap-consent";

export function getConsent(): ConsentState | null {
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

export function setConsent(analytics: boolean): void {
  const state: ConsentState = {
    essential: true,
    analytics,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function hasAnalyticsConsent(): boolean {
  return getConsent()?.analytics === true;
}

export function hasConsentDecision(): boolean {
  return getConsent() !== null;
}

export function clearConsent(): void {
  localStorage.removeItem(CONSENT_KEY);
}
