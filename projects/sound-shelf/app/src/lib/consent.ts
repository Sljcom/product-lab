export interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

const CONSENT_KEY = "soundshelf-cookie-consent";

export function getConsent(): ConsentState | null {
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

export function setConsent(
  opts: Omit<ConsentState, "essential" | "timestamp">
): void {
  const state: ConsentState = {
    essential: true,
    ...opts,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function hasConsented(): boolean {
  return getConsent() !== null;
}

export function hasAnalyticsConsent(): boolean {
  return getConsent()?.analytics === true;
}

export function clearConsent(): void {
  localStorage.removeItem(CONSENT_KEY);
}
