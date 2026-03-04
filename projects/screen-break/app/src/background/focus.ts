import {
  getFocusMode,
  setFocusMode,
  getTodayData,
  saveDailyData,
} from "../shared/storage-api.ts";
import type { FocusModeState, FocusSession } from "../shared/types.ts";
import { FOCUS_ALARM_NAME } from "../shared/constants.ts";

export async function startFocusSession(
  duration: number,
  blockedSites: string[]
): Promise<void> {
  const state: FocusModeState = {
    active: true,
    startedAt: Date.now(),
    duration,
    blockedSites,
  };

  await setFocusMode(state);

  await chrome.alarms.create(FOCUS_ALARM_NAME, {
    delayInMinutes: duration,
  });

  // Update badge to indicate focus mode
  await chrome.action.setBadgeText({ text: "F" });
  await chrome.action.setBadgeBackgroundColor({ color: "#3d7a5f" });
}

export async function endFocusSession(completed: boolean): Promise<void> {
  const focusMode = await getFocusMode();

  if (focusMode.active && focusMode.startedAt) {
    const session: FocusSession = {
      startedAt: focusMode.startedAt,
      endedAt: Date.now(),
      duration: focusMode.duration,
      blockedSites: focusMode.blockedSites,
      completed,
    };

    const data = await getTodayData();
    data.focusSessions.push(session);
    await saveDailyData(data);
  }

  await setFocusMode({
    active: false,
    startedAt: null,
    duration: 25,
    blockedSites: [],
  });

  await chrome.alarms.clear(FOCUS_ALARM_NAME);
  await chrome.action.setBadgeText({ text: "" });

  if (completed) {
    await chrome.notifications.create(`focus-complete-${Date.now()}`, {
      type: "basic",
      iconUrl: chrome.runtime.getURL("icons/icon-128.png"),
      title: "Focus session complete!",
      message: `Great work! You stayed focused for ${focusMode.duration} minutes.`,
      priority: 1,
    });
  }
}

export async function handleFocusAlarm(): Promise<void> {
  await endFocusSession(true);
}

export async function isUrlBlocked(url: string): Promise<boolean> {
  const focusMode = await getFocusMode();
  if (!focusMode.active) return false;

  try {
    const parsed = new URL(url);
    const domain = parsed.hostname.replace(/^www\./, "");

    return focusMode.blockedSites.some(
      (blocked) =>
        domain === blocked || domain.endsWith(`.${blocked}`)
    );
  } catch {
    return false;
  }
}
