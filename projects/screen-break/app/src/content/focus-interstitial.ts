// This content script runs on all pages and is used by the background
// service worker to detect navigation. The actual blocking redirect
// is handled in background/index.ts via chrome.webNavigation.onBeforeNavigate.
// This file is kept minimal — the interstitial UI is a separate HTML page.
export {};
