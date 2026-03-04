import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/core/supabase/client";
import { db } from "@/core/db/dexie";
import type { Trip } from "@/types/trip";

export function useTrip(tripId: string | undefined) {
  return useQuery<Trip | null>({
    queryKey: ["trip", tripId],
    queryFn: async () => {
      if (!tripId) return null;

      // Try server first
      if (navigator.onLine) {
        const { data, error } = await supabase
          .from("trips")
          .select("*")
          .eq("id", tripId)
          .single();

        if (!error && data) {
          const trip = data as Trip;
          await db.trips.put(trip);
          return trip;
        }
      }

      // Fallback to local
      return (await db.trips.get(tripId)) ?? null;
    },
    enabled: !!tripId,
  });
}
