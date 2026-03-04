interface QueuedMutation {
  id: string;
  table: string;
  operation: "insert" | "update" | "delete";
  data: Record<string, unknown>;
  timestamp: number;
}

const QUEUE_KEY = "tripkit-offline-queue";

export function getOfflineQueue(): QueuedMutation[] {
  const stored = localStorage.getItem(QUEUE_KEY);
  if (!stored) return [];
  return JSON.parse(stored) as QueuedMutation[];
}

export function addToOfflineQueue(mutation: Omit<QueuedMutation, "id" | "timestamp">) {
  const queue = getOfflineQueue();
  queue.push({
    ...mutation,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  });
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export function removeFromOfflineQueue(id: string) {
  const queue = getOfflineQueue().filter((m) => m.id !== id);
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export function clearOfflineQueue() {
  localStorage.removeItem(QUEUE_KEY);
}
