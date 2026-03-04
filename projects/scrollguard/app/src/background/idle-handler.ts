const IDLE_DETECTION_INTERVAL_SECONDS = 60;

let idleState: chrome.idle.IdleState = "active";

export function getIdleState(): chrome.idle.IdleState {
  return idleState;
}

export function isUserActive(): boolean {
  return idleState === "active";
}

export function setupIdleDetection(
  onIdle: () => void,
  onActive: () => void,
): void {
  chrome.idle.setDetectionInterval(IDLE_DETECTION_INTERVAL_SECONDS);

  chrome.idle.onStateChanged.addListener((newState) => {
    const wasActive = idleState === "active";
    idleState = newState;

    if (newState === "active" && !wasActive) {
      onActive();
    } else if (newState !== "active" && wasActive) {
      onIdle();
    }
  });
}
