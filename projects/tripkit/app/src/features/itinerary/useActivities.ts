import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/core/supabase/client";
import { db } from "@/core/db/dexie";
import { addToSyncQueue } from "@/core/db/sync";
import { useAuth } from "@/core/auth/useAuth";
import type { Activity, CreateActivityInput } from "@/types/trip";

export function useActivities(tripId: string) {
  return useQuery<Activity[]>({
    queryKey: ["activities", tripId],
    queryFn: async () => {
      if (navigator.onLine) {
        const { data, error } = await supabase
          .from("activities")
          .select("*")
          .eq("trip_id", tripId)
          .order("day_index")
          .order("order_index");

        if (!error && data) {
          const activities = data as Activity[];
          await db.activities.where("trip_id").equals(tripId).delete();
          await db.activities.bulkPut(activities);
          return activities;
        }
      }

      return db.activities
        .where("trip_id")
        .equals(tripId)
        .sortBy("order_index");
    },
  });
}

export function useCreateActivity() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (input: CreateActivityInput) => {
      if (!user) throw new Error("Not authenticated");

      const existing = await db.activities
        .where("trip_id")
        .equals(input.trip_id)
        .filter((a) => a.day_index === input.day_index)
        .count();

      const activity: Activity = {
        id: crypto.randomUUID(),
        trip_id: input.trip_id,
        day_index: input.day_index,
        order_index: existing,
        name: input.name,
        location: input.location ?? "",
        lat: input.lat ?? null,
        lng: input.lng ?? null,
        start_time: input.start_time ?? null,
        end_time: input.end_time ?? null,
        category: input.category,
        notes: input.notes ?? "",
        url: input.url ?? null,
        created_by: user.id,
        created_at: new Date().toISOString(),
      };

      await db.activities.put(activity);

      if (navigator.onLine) {
        await supabase.from("activities").insert(activity);
      } else {
        addToSyncQueue({ table: "activities", operation: "insert", data: activity as unknown as Record<string, unknown> });
      }

      return activity;
    },
    onSuccess: (activity) => {
      void queryClient.invalidateQueries({ queryKey: ["activities", activity.trip_id] });
    },
  });
}

export function useDeleteActivity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, tripId }: { id: string; tripId: string }) => {
      await db.activities.delete(id);

      if (navigator.onLine) {
        await supabase.from("activities").delete().eq("id", id);
      } else {
        addToSyncQueue({ table: "activities", operation: "delete", data: { id } });
      }

      return tripId;
    },
    onSuccess: (tripId) => {
      void queryClient.invalidateQueries({ queryKey: ["activities", tripId] });
    },
  });
}
