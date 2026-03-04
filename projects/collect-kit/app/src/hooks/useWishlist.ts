import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { DEMO_MODE, supabase } from "@/lib/supabase";
import { DEMO_WISHLIST } from "@/lib/demo-data";
import type { WishlistItem, Category } from "@/types/collection";
import { useAuthStore } from "@/stores/useAuthStore";

export function useWishlist() {
  const profile = useAuthStore((s) => s.profile);

  return useQuery({
    queryKey: ["wishlist", profile?.id],
    queryFn: async (): Promise<WishlistItem[]> => {
      if (DEMO_MODE) return DEMO_WISHLIST;
      const { data, error } = await supabase
        .from("wishlist_items")
        .select("*")
        .eq("user_id", profile!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as WishlistItem[];
    },
    enabled: !!profile,
  });
}

interface AddWishlistInput {
  category: Category;
  name: string;
  description?: string;
  max_price?: number;
}

export function useAddWishlistItem() {
  const queryClient = useQueryClient();
  const profile = useAuthStore((s) => s.profile);

  return useMutation({
    mutationFn: async (input: AddWishlistInput): Promise<WishlistItem> => {
      if (DEMO_MODE) {
        return {
          id: `wish-${Date.now()}`,
          user_id: profile!.id,
          category: input.category,
          name: input.name,
          description: input.description ?? null,
          max_price: input.max_price ?? null,
          created_at: new Date().toISOString(),
        };
      }
      const { data, error } = await supabase
        .from("wishlist_items")
        .insert({ ...input, user_id: profile!.id })
        .select()
        .single();
      if (error) throw error;
      return data as WishlistItem;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });
}

export function useDeleteWishlistItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      if (DEMO_MODE) return;
      const { error } = await supabase.from("wishlist_items").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });
}
