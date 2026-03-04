import type { ContentCategory, DailySummary, SiteEntry } from "@/types";
import { getToday } from "@/lib/date-utils";
import { categorize } from "./categorizer";
import {
  getDailySummary,
  saveDailySummary,
  getTrackingState,
  saveTrackingState,
  getSettings,
} from "./storage";
import { checkBudgets } from "./budget-checker";

const MAX_TOP_SITES = 20;

async function recordTimeForCurrentDomain(): Promise<void> {
  const tracking = await getTrackingState();
  if (
    !tracking.isActive ||
    !tracking.currentDomain ||
    !tracking.currentCategory ||
    tracking.startTime === null
  ) {
    return;
  }

  const now = Date.now();
  const elapsedMinutes = (now - tracking.startTime) / (1000 * 60);

  // Skip if less than 1 second (tab switch noise)
  if (elapsedMinutes < 1 / 60) return;

  // Cap a single tracking segment at 30 minutes to prevent runaway
  const cappedMinutes = Math.min(elapsedMinutes, 30);

  const today = getToday();
  const daily = await getDailySummary(today);

  // Update category total
  daily.categories[tracking.currentCategory] += cappedMinutes;
  daily.totalMinutes += cappedMinutes;

  // Update top sites
  updateTopSites(
    daily,
    tracking.currentDomain,
    tracking.currentCategory,
    cappedMinutes,
  );

  await saveDailySummary(daily);

  // Check budgets and maybe send nudge
  const settings = await getSettings();
  const nudge = await checkBudgets(daily, settings);
  if (nudge) {
    sendNudgeToActiveTab(nudge);
  }
}

function updateTopSites(
  daily: DailySummary,
  domain: string,
  category: ContentCategory,
  minutes: number,
): void {
  const existing = daily.topSites.find((s) => s.domain === domain);
  if (existing) {
    existing.minutes += minutes;
  } else {
    daily.topSites.push({ domain, category, minutes });
  }
  // Sort by time descending and keep top N
  daily.topSites.sort((a, b) => b.minutes - a.minutes);
  if (daily.topSites.length > MAX_TOP_SITES) {
    daily.topSites = daily.topSites.slice(0, MAX_TOP_SITES);
  }
}

function sendNudgeToActiveTab(nudge: {
  category: ContentCategory;
  categoryLabel: string;
  usedMinutes: number;
  budgetMinutes: number;
  threshold: number;
}): void {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (tab?.id) {
      chrome.tabs.sendMessage(tab.id, {
        type: "SHOW_NUDGE",
        payload: nudge,
      }).catch(() => {
        // Content script might not be loaded on this tab
      });
    }
  });
}

export async function handleTabChange(
  url: string | undefined,
): Promise<void> {
  // Record time on previous domain
  await recordTimeForCurrentDomain();

  if (!url) {
    await saveTrackingState({
      isActive: true,
      currentDomain: null,
      currentCategory: null,
      startTime: null,
    });
    return;
  }

  const settings = await getSettings();
  if (settings.isPaused) {
    await saveTrackingState({
      isActive: false,
      currentDomain: null,
      currentCategory: null,
      startTime: null,
    });
    return;
  }

  const result = await categorize(url);
  if (!result) {
    await saveTrackingState({
      isActive: true,
      currentDomain: null,
      currentCategory: null,
      startTime: null,
    });
    return;
  }

  // Check if this domain is excluded
  if (settings.excludedDomains.includes(result.domain)) {
    await saveTrackingState({
      isActive: true,
      currentDomain: null,
      currentCategory: null,
      startTime: null,
    });
    return;
  }

  await saveTrackingState({
    isActive: true,
    currentDomain: result.domain,
    currentCategory: result.category,
    startTime: Date.now(),
  });
}

export async function handleIdle(): Promise<void> {
  await recordTimeForCurrentDomain();
  const tracking = await getTrackingState();
  await saveTrackingState({
    ...tracking,
    startTime: null,
  });
}

export async function handleActive(): Promise<void> {
  // Resume tracking from now
  const tracking = await getTrackingState();
  if (tracking.currentDomain) {
    await saveTrackingState({
      ...tracking,
      startTime: Date.now(),
    });
  }
}
