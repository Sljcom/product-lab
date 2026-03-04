import { useQuery } from "@tanstack/react-query";
import { DEMO_MODE, supabase } from "@/lib/supabase";
import { DEMO_PROFILE, DEMO_ITEMS, DEMO_PUBLIC_PROFILES } from "@/lib/demo-data";
import type { PublicProfile } from "@/types/profile";
import type { CollectionItem } from "@/types/collection";

export function usePublicProfile(username: string) {
  return useQuery({
    queryKey: ["profile", username],
    queryFn: async (): Promise<{
      profile: PublicProfile;
      items: CollectionItem[];
    } | null> => {
      if (DEMO_MODE) {
        if (username === DEMO_PROFILE.username) {
          const totalValue = DEMO_ITEMS.reduce(
            (sum, i) => sum + (i.estimated_value ?? 0),
            0,
          );
          return {
            profile: {
              ...DEMO_PROFILE,
              item_count: DEMO_ITEMS.length,
              total_value: totalValue,
            },
            items: DEMO_ITEMS,
          };
        }
        const pub = DEMO_PUBLIC_PROFILES.find((p) => p.username === username);
        if (!pub) return null;
        return { profile: pub, items: [] };
      }

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("username", username)
        .single();
      if (profileError) return null;

      const { data: items } = await supabase
        .from("collection_items")
        .select("*")
        .eq("user_id", profileData.id)
        .order("created_at", { ascending: false });

      const totalValue = (items ?? []).reduce(
        (sum: number, i: CollectionItem) => sum + (i.estimated_value ?? 0),
        0,
      );

      return {
        profile: {
          ...(profileData as PublicProfile),
          item_count: items?.length ?? 0,
          total_value: totalValue,
        },
        items: (items ?? []) as CollectionItem[],
      };
    },
    enabled: !!username,
  });
}
