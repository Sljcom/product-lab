import { useQuery } from "@tanstack/react-query";
import { DEMO_MODE, supabase } from "@/lib/supabase";
import { DEMO_TRADE_LISTINGS } from "@/lib/demo-data";
import type { TradeListing } from "@/types/trade";

export function useTradesFeed(category?: string) {
  return useQuery({
    queryKey: ["trades", category],
    queryFn: async (): Promise<TradeListing[]> => {
      if (DEMO_MODE) {
        if (category && category !== "all") {
          return DEMO_TRADE_LISTINGS.filter((t) => t.category === category);
        }
        return DEMO_TRADE_LISTINGS;
      }
      let query = supabase
        .from("collection_items")
        .select(
          "id, name, category, condition, estimated_value, trade_description, photo_urls, profiles!inner(username, display_name, avatar_url)",
        )
        .eq("for_trade", true)
        .order("created_at", { ascending: false });

      if (category && category !== "all") {
        query = query.eq("category", category);
      }

      const { data, error } = await query;
      if (error) throw error;
      return (data ?? []).map((row) => ({
        ...row,
        user: Array.isArray(row.profiles) ? row.profiles[0]! : row.profiles,
      })) as unknown as TradeListing[];
    },
  });
}
