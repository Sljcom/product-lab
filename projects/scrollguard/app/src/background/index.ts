import { handleTabChange, handleIdle, handleActive } from "./tracker";
import { setupIdleDetection } from "./idle-handler";
import { getSettings, getOnboarded, purgeOldData } from "./storage";
import { dismissNudge } from "./budget-checker";
import type { ContentCategory } from "@/types";

// --- Event Listeners ---

// Tab activated (user switches to a different tab)
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    await handleTabChange(tab.url);
  } catch {
    // Tab might have been closed
  }
});

// Tab updated (URL changes in current tab — navigation)
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.active) {
    await handleTabChange(tab.url);
  }
});

// Window focus changed
chrome.windows.onFocusChanged.addListener(async (windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    // Browser lost focus — pause tracking
    await handleIdle();
  } else {
    // Browser regained focus — find the active tab and resume
    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        windowId,
      });
      if (tab?.url) {
        await handleTabChange(tab.url);
      }
    } catch {
      // Window might have been closed
    }
  }
});

// Idle detection
setupIdleDetection(
  () => void handleIdle(),
  () => void handleActive(),
);

// --- Alarms ---

chrome.alarms.create("purge-old-data", { periodInMinutes: 60 * 6 }); // Every 6 hours
chrome.alarms.create("midnight-reset", { periodInMinutes: 1 }); // Check every minute for midnight

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "purge-old-data") {
    const settings = await getSettings();
    await purgeOldData(settings.dataRetentionDays);
  }
  // midnight-reset isn't strictly needed since we key by date, but it
  // ensures tracking state resets cleanly at midnight
});

// --- Messages from content script or popup ---

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "NUDGE_DISMISSED" && typeof message.category === "string") {
    dismissNudge(message.category as ContentCategory)
      .then(() => sendResponse({ ok: true }))
      .catch(() => sendResponse({ ok: false }));
    return true; // async response
  }

  if (message.type === "GET_CURRENT_TAB_INFO") {
    chrome.tabs.query({ active: true, currentWindow: true }).then(async (tabs) => {
      const tab = tabs[0];
      if (tab?.url) {
        const { categorize } = await import("./categorizer");
        const result = await categorize(tab.url);
        sendResponse(result);
      } else {
        sendResponse(null);
      }
    });
    return true;
  }

  return false;
});

// --- Install & Startup ---

chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === "install") {
    const alreadyOnboarded = await getOnboarded();
    if (!alreadyOnboarded) {
      chrome.tabs.create({
        url: chrome.runtime.getURL("src/onboarding/index.html"),
      });
    }
  }

  // Initial data purge
  const settings = await getSettings();
  await purgeOldData(settings.dataRetentionDays);
});
