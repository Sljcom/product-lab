import { startTracking } from "./tracker.ts";
import {
  scheduleBreakAlarm,
  handleBreakAlarm,
  handleNotificationButton,
} from "./breaks.ts";
import { handleFocusAlarm, isUrlBlocked } from "./focus.ts";
import { cleanOldData, getSettings } from "../shared/storage-api.ts";
import { BREAK_ALARM_NAME, FOCUS_ALARM_NAME } from "../shared/constants.ts";

// Start tracking when service worker activates
startTracking();
scheduleBreakAlarm();

// Handle all alarms in a single listener
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (
    alarm.name === BREAK_ALARM_NAME ||
    alarm.name === `${BREAK_ALARM_NAME}-snooze`
  ) {
    handleBreakAlarm();
  } else if (alarm.name === FOCUS_ALARM_NAME) {
    handleFocusAlarm();
  } else if (alarm.name === "daily-cleanup") {
    const settings = await getSettings();
    await cleanOldData(settings.dataRetentionDays);
  }
});

// Handle notification button clicks
chrome.notifications.onButtonClicked.addListener(
  (notificationId, buttonIndex) => {
    handleNotificationButton(notificationId, buttonIndex);
  }
);

// Handle tab navigation to check focus mode blocking
chrome.webNavigation.onBeforeNavigate.addListener(async (details) => {
  if (details.frameId !== 0) return;

  const blocked = await isUrlBlocked(details.url);
  if (blocked) {
    // Redirect to focus interstitial
    chrome.tabs.update(details.tabId, {
      url: chrome.runtime.getURL(
        `src/content/focus-blocked.html?url=${encodeURIComponent(details.url)}`
      ),
    });
  }
});

// Handle messages from focus-blocked page and popup
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "end-focus-session") {
    import("./focus.ts").then(({ endFocusSession }) => {
      endFocusSession(false).then(() => sendResponse({ success: true }));
    });
    return true; // async response
  }
  if (message.type === "start-focus-session") {
    import("./focus.ts").then(({ startFocusSession }) => {
      startFocusSession(message.duration, message.blockedSites).then(() =>
        sendResponse({ success: true })
      );
    });
    return true;
  }
  if (message.type === "end-focus-completed") {
    import("./focus.ts").then(({ endFocusSession }) => {
      endFocusSession(true).then(() => sendResponse({ success: true }));
    });
    return true;
  }
  return false;
});

// Reschedule break alarm when settings change
chrome.storage.onChanged.addListener((changes) => {
  if (changes["settings"]) {
    scheduleBreakAlarm();
  }
});

// Clean old data on startup
chrome.runtime.onInstalled.addListener(async () => {
  const settings = await getSettings();
  await cleanOldData(settings.dataRetentionDays);
});

// Schedule daily cleanup alarm
chrome.alarms.create("daily-cleanup", { periodInMinutes: 1440 });
