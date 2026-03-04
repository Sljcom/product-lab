import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/core/supabase/client";
import type { TripMember } from "@/types/trip";

export function useTripMembers(tripId: string | undefined) {
  return useQuery<TripMember[]>({
    queryKey: ["trip-members", tripId],
    queryFn: async () => {
      if (!tripId) return [];

      const { data, error } = await supabase
        .from("trip_members")
        .select("*, user:profiles(*)")
        .eq("trip_id", tripId);

      if (error || !data) return [];
      return data as TripMember[];
    },
    enabled: !!tripId && navigator.onLine,
  });
}
