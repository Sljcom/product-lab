import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/core/supabase/client";
import { db } from "@/core/db/dexie";
import { useAuth } from "@/core/auth/useAuth";
import type { Trip } from "@/types/trip";

export function useTripsList() {
  const { user } = useAuth();

  return useQuery<Trip[]>({
    queryKey: ["trips", user?.id],
    queryFn: async () => {
      if (!user) return [];

      // Try server first
      if (navigator.onLine) {
        const { data, error } = await supabase
          .from("trips")
          .select("*, trip_members!inner(user_id)")
          .eq("trip_members.user_id", user.id)
          .order("updated_at", { ascending: false });

        if (!error && data) {
          const trips = data as Trip[];
          await db.trips.bulkPut(trips);
          return trips;
        }
      }

      // Fallback to local
      return db.trips.orderBy("updated_at").reverse().toArray();
    },
    enabled: !!user,
  });
}
