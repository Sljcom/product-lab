import type { QueueEntry } from "./types.js";
import {
  ELO_RANGE_INITIAL,
  ELO_RANGE_EXPANSION_PER_SEC,
  MATCHMAKING_TIMEOUT_MS,
} from "@polyduel/shared";

const casualQueue: QueueEntry[] = [];
const rankedQueue: QueueEntry[] = [];

export function addToQueue(
  mode: "casual" | "ranked",
  entry: QueueEntry
): void {
  const queue = mode === "casual" ? casualQueue : rankedQueue;
  // Don't add duplicates
  if (queue.some((e) => e.socketId === entry.socketId)) return;
  queue.push(entry);
}

export function removeFromQueue(socketId: string): void {
  removeFromArray(casualQueue, socketId);
  removeFromArray(rankedQueue, socketId);
}

function removeFromArray(queue: QueueEntry[], socketId: string): void {
  const idx = queue.findIndex((e) => e.socketId === socketId);
  if (idx !== -1) queue.splice(idx, 1);
}

export function findMatch(
  mode: "casual" | "ranked"
): [QueueEntry, QueueEntry] | null {
  const queue = mode === "casual" ? casualQueue : rankedQueue;
  if (queue.length < 2) return null;

  const now = Date.now();

  // For casual mode, just match the first two
  if (mode === "casual") {
    const p1 = queue.shift()!;
    const p2 = queue.shift()!;
    return [p1, p2];
  }

  // For ranked, try to match by ELO
  for (let i = 0; i < queue.length; i++) {
    const p1 = queue[i]!;
    const waitTime = (now - p1.joinedAt) / 1000;
    const range = ELO_RANGE_INITIAL + waitTime * ELO_RANGE_EXPANSION_PER_SEC;

    for (let j = i + 1; j < queue.length; j++) {
      const p2 = queue[j]!;
      const eloDiff = Math.abs(p1.rating - p2.rating);
      if (eloDiff <= range) {
        queue.splice(j, 1);
        queue.splice(i, 1);
        return [p1, p2];
      }
    }

    // If waited too long, match with anyone
    if (waitTime * 1000 > MATCHMAKING_TIMEOUT_MS && queue.length >= 2) {
      const p2Idx = i === 0 ? 1 : 0;
      const p2 = queue[p2Idx]!;
      queue.splice(Math.max(i, p2Idx), 1);
      queue.splice(Math.min(i, p2Idx), 1);
      return [p1, p2];
    }
  }

  return null;
}

export function getQueueSize(mode: "casual" | "ranked"): number {
  return mode === "casual" ? casualQueue.length : rankedQueue.length;
}
