const CONSENT_KEY = 'loopnote_cookie_consent'

export type ConsentStatus = 'accepted' | 'rejected' | null

export function getConsentStatus(): ConsentStatus {
  try {
    return (localStorage.getItem(CONSENT_KEY) as ConsentStatus) ?? null
  } catch {
    return null
  }
}

export function setConsentStatus(status: 'accepted' | 'rejected'): void {
  try {
    localStorage.setItem(CONSENT_KEY, status)
  } catch {
    // Ignore storage errors
  }
}

export function hasGivenConsent(): boolean {
  return getConsentStatus() === 'accepted'
}
