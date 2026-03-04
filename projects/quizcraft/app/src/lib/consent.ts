const CONSENT_STORAGE_KEY = "quizcraft-consent";

export interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

export function getConsent(): ConsentState | null {
  const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
  if (!stored) return null;

  try {
    const parsed: unknown = JSON.parse(stored);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "essential" in parsed &&
      "functional" in parsed &&
      "analytics" in parsed &&
      "timestamp" in parsed
    ) {
      return parsed as ConsentState;
    }
    return null;
  } catch {
    return null;
  }
}

export function setConsent(consent: {
  functional: boolean;
  analytics: boolean;
}): void {
  const state: ConsentState = {
    essential: true,
    functional: consent.functional,
    analytics: consent.analytics,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
}

export function hasConsent(category: "functional" | "analytics"): boolean {
  const consent = getConsent();
  if (!consent) return false;
  return consent[category];
}

export function clearConsent(): void {
  localStorage.removeItem(CONSENT_STORAGE_KEY);
}
