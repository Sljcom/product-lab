import { classifyDomain, extractDomain } from "../shared/categories.ts";
import { addTimeToSite, getSettings } from "../shared/storage-api.ts";
import { FLUSH_INTERVAL_MS } from "../shared/constants.ts";

let activeDomain: string | null = null;
let lastTickAt: number = Date.now();
let accumulatedSeconds: Record<string, number> = {};
let flushTimer: ReturnType<typeof setInterval> | null = null;

async function updateActiveTab(): Promise<void> {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    if (tab?.url) {
      activeDomain = extractDomain(tab.url);
    } else {
      activeDomain = null;
    }
  } catch {
    activeDomain = null;
  }
  lastTickAt = Date.now();
}

function tick(): void {
  if (!activeDomain) {
    lastTickAt = Date.now();
    return;
  }

  const now = Date.now();
  const elapsed = Math.round((now - lastTickAt) / 1000);
  lastTickAt = now;

  if (elapsed > 0 && elapsed < 300) {
    accumulatedSeconds[activeDomain] =
      (accumulatedSeconds[activeDomain] ?? 0) + elapsed;
  }
}

async function flush(): Promise<void> {
  const toFlush = { ...accumulatedSeconds };
  accumulatedSeconds = {};

  const settings = await getSettings();

  for (const [domain, seconds] of Object.entries(toFlush)) {
    if (seconds > 0) {
      const category = classifyDomain(domain, settings.categoryOverrides);
      await addTimeToSite(domain, seconds, category);
    }
  }
}

export function startTracking(): void {
  updateActiveTab();

  chrome.tabs.onActivated.addListener((_info) => {
    tick();
    updateActiveTab();
  });

  chrome.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
    if (changeInfo.status === "complete" && tab.active) {
      tick();
      updateActiveTab();
    }
  });

  chrome.windows.onFocusChanged.addListener((windowId) => {
    tick();
    if (windowId === chrome.windows.WINDOW_ID_NONE) {
      activeDomain = null;
      lastTickAt = Date.now();
    } else {
      updateActiveTab();
    }
  });

  // Flush accumulated time every 30 seconds
  flushTimer = setInterval(async () => {
    tick();
    await flush();
  }, FLUSH_INTERVAL_MS);
}

export function stopTracking(): void {
  if (flushTimer) {
    clearInterval(flushTimer);
    flushTimer = null;
  }
  tick();
  flush();
}
