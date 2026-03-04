import { showNudgeBanner } from "./nudge-banner";

// Listen for messages from the background script
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "SHOW_NUDGE" && message.payload) {
    showNudgeBanner(message.payload);
    sendResponse({ ok: true });
  }
  return false;
});
