"use client";

const CONSENT_KEY = "tipjarpro_cookie_consent";

export type ConsentState = "accepted" | "rejected" | null;

export function getConsentState(): ConsentState {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CONSENT_KEY) as ConsentState;
}

export function setConsentState(state: "accepted" | "rejected"): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_KEY, state);
  window.dispatchEvent(new Event("consent-updated"));
}

export function hasConsentBeenSet(): boolean {
  return getConsentState() !== null;
}

export function isAnalyticsAllowed(): boolean {
  return getConsentState() === "accepted";
}
