import { db } from "./dexie";
import { supabase } from "@/core/supabase/client";
import type { Trip, Activity } from "@/types/trip";

interface SyncQueueItem {
  id: string;
  table: string;
  operation: "insert" | "update" | "delete";
  data: Record<string, unknown>;
  timestamp: number;
}

const syncQueue: SyncQueueItem[] = [];

export function addToSyncQueue(item: Omit<SyncQueueItem, "id" | "timestamp">) {
  syncQueue.push({
    ...item,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  });
  processSyncQueue();
}

async function processSyncQueue() {
  if (!navigator.onLine || syncQueue.length === 0) return;

  const item = syncQueue[0];
  if (!item) return;

  try {
    if (item.operation === "insert") {
      await supabase.from(item.table).insert(item.data);
    } else if (item.operation === "update") {
      const { id, ...rest } = item.data;
      await supabase.from(item.table).update(rest).eq("id", id as string);
    } else if (item.operation === "delete") {
      await supabase.from(item.table).delete().eq("id", item.data.id as string);
    }
    syncQueue.shift();
    processSyncQueue();
  } catch {
    // Will retry on next online event
  }
}

export async function syncTripsFromServer(userId: string): Promise<Trip[]> {
  const { data, error } = await supabase
    .from("trips")
    .select("*, trip_members!inner(user_id)")
    .eq("trip_members.user_id", userId);

  if (error || !data) return [];

  const trips = data as Trip[];
  await db.trips.bulkPut(trips);
  return trips;
}

export async function syncActivitiesFromServer(tripId: string): Promise<Activity[]> {
  const { data, error } = await supabase
    .from("activities")
    .select("*")
    .eq("trip_id", tripId)
    .order("day_index")
    .order("order_index");

  if (error || !data) return [];

  const activities = data as Activity[];
  await db.activities.where("trip_id").equals(tripId).delete();
  await db.activities.bulkPut(activities);
  return activities;
}

// Listen for online events and process queue
if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    processSyncQueue();
  });
}
