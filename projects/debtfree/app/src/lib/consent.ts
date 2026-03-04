'use client';

const CONSENT_KEY = 'debtfree-cookie-consent';

export type ConsentState = 'accepted' | 'rejected' | 'undecided';

export interface ConsentPreferences {
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp?: string;
}

export function getConsentState(): ConsentState {
  if (typeof window === 'undefined') return 'undecided';
  const value = localStorage.getItem(CONSENT_KEY);
  if (value === 'accepted' || value === 'rejected') return value;
  return 'undecided';
}

export function setConsentState(state: 'accepted' | 'rejected'): void {
  localStorage.setItem(CONSENT_KEY, state);
}

/** Returns the stored consent preferences, or null if no consent has been given */
export function getConsent(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(CONSENT_KEY + '-prefs');
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ConsentPreferences;
  } catch {
    return null;
  }
}

/** Stores consent preferences with GDPR-required timestamp */
export function setConsent(prefs: Omit<ConsentPreferences, 'timestamp'>): void {
  const prefsWithTimestamp: ConsentPreferences = {
    ...prefs,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY + '-prefs', JSON.stringify(prefsWithTimestamp));
  const state = prefs.analytics || prefs.functional ? 'accepted' : 'rejected';
  setConsentState(state);
}
