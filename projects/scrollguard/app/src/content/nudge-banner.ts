import nudgeStyles from "./nudge-banner.css?inline";

const CONTAINER_ID = "scrollguard-nudge-host";

interface NudgePayload {
  category: string;
  categoryLabel: string;
  usedMinutes: number;
  budgetMinutes: number;
  threshold: number;
}

function getThresholdClass(threshold: number): string {
  if (threshold >= 150) return "threshold-150";
  if (threshold >= 100) return "threshold-100";
  return "threshold-90";
}

function getNudgeMessage(payload: NudgePayload): string {
  const { categoryLabel, usedMinutes, budgetMinutes, threshold } = payload;

  if (threshold >= 150) {
    const overMinutes = usedMinutes - budgetMinutes;
    return `You're ${overMinutes} minutes over your ${categoryLabel} budget. Time to switch to something else?`;
  }
  if (threshold >= 100) {
    return `You've exceeded your ${categoryLabel} budget (${usedMinutes}/${budgetMinutes} min). Consider taking a break.`;
  }
  return `You've used ${usedMinutes} of ${budgetMinutes} minutes of your ${categoryLabel} budget today.`;
}

export function showNudgeBanner(payload: NudgePayload): void {
  // Remove existing nudge if any
  removeNudgeBanner();

  // Create shadow host
  const host = document.createElement("div");
  host.id = CONTAINER_ID;
  host.style.all = "initial";

  const shadow = host.attachShadow({ mode: "closed" });

  // Inject styles
  const style = document.createElement("style");
  style.textContent = nudgeStyles;
  shadow.appendChild(style);

  // Build banner
  const banner = document.createElement("div");
  banner.className = `scrollguard-nudge ${getThresholdClass(payload.threshold)}`;

  const icon = document.createElement("span");
  icon.className = "scrollguard-nudge-icon";
  icon.textContent = "🛡️";

  const text = document.createElement("span");
  text.className = "scrollguard-nudge-text";
  text.textContent = getNudgeMessage(payload);

  const dismiss = document.createElement("button");
  dismiss.className = "scrollguard-nudge-dismiss";
  dismiss.textContent = "Dismiss";
  dismiss.addEventListener("click", () => {
    banner.classList.add("dismissing");
    // Send dismissal to background
    chrome.runtime.sendMessage({
      type: "NUDGE_DISMISSED",
      category: payload.category,
    });
    setTimeout(() => removeNudgeBanner(), 200);
  });

  banner.appendChild(icon);
  banner.appendChild(text);
  banner.appendChild(dismiss);
  shadow.appendChild(banner);

  document.documentElement.appendChild(host);
}

export function removeNudgeBanner(): void {
  const existing = document.getElementById(CONTAINER_ID);
  if (existing) {
    existing.remove();
  }
}
