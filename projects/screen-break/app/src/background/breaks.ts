import {
  getSettings,
  recordBreakSuggested,
  getFocusMode,
} from "../shared/storage-api.ts";
import {
  BREAK_ALARM_NAME,
  FREE_EXERCISES,
} from "../shared/constants.ts";

export async function scheduleBreakAlarm(): Promise<void> {
  const settings = await getSettings();
  if (!settings.notificationsEnabled) return;

  await chrome.alarms.clear(BREAK_ALARM_NAME);
  await chrome.alarms.create(BREAK_ALARM_NAME, {
    delayInMinutes: settings.breakInterval,
    periodInMinutes: settings.breakInterval,
  });
}

export async function handleBreakAlarm(): Promise<void> {
  const settings = await getSettings();
  if (!settings.notificationsEnabled) return;

  // Don't interrupt focus sessions with break reminders if user prefers
  const focusMode = await getFocusMode();
  if (focusMode.active) return;

  const exercise =
    FREE_EXERCISES[Math.floor(Math.random() * FREE_EXERCISES.length)];
  if (!exercise) return;

  await recordBreakSuggested();

  await chrome.notifications.create(`break-${Date.now()}`, {
    type: "basic",
    iconUrl: chrome.runtime.getURL("icons/icon-128.png"),
    title: "Time for a quick break!",
    message: `${exercise.title}: ${exercise.instruction}`,
    buttons: [{ title: "I took a break" }, { title: "Snooze 5 min" }],
    priority: 1,
    requireInteraction: false,
  });
}

export async function handleNotificationButton(
  notificationId: string,
  buttonIndex: number
): Promise<void> {
  if (!notificationId.startsWith("break-")) return;

  if (buttonIndex === 0) {
    // "I took a break"
    const { recordBreakTaken } = await import("../shared/storage-api.ts");
    await recordBreakTaken();
  } else if (buttonIndex === 1) {
    // "Snooze 5 min"
    await chrome.alarms.create(`${BREAK_ALARM_NAME}-snooze`, {
      delayInMinutes: 5,
    });
  }

  chrome.notifications.clear(notificationId);
}
