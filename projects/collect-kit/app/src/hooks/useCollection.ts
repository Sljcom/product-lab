import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { DEMO_MODE, supabase } from "@/lib/supabase";
import { DEMO_ITEMS } from "@/lib/demo-data";
import type { CollectionItem, Category } from "@/types/collection";
import { useAuthStore } from "@/stores/useAuthStore";

export function useCollection() {
  const profile = useAuthStore((s) => s.profile);

  return useQuery({
    queryKey: ["collection", profile?.id],
    queryFn: async (): Promise<CollectionItem[]> => {
      if (DEMO_MODE) return DEMO_ITEMS;
      const { data, error } = await supabase
        .from("collection_items")
        .select("*")
        .eq("user_id", profile!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as CollectionItem[];
    },
    enabled: !!profile,
  });
}

export function useCollectionItem(id: string) {
  const profile = useAuthStore((s) => s.profile);

  return useQuery({
    queryKey: ["collection", "item", id],
    queryFn: async (): Promise<CollectionItem | null> => {
      if (DEMO_MODE) return DEMO_ITEMS.find((i) => i.id === id) ?? null;
      const { data, error } = await supabase
        .from("collection_items")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as CollectionItem;
    },
    enabled: !!profile && !!id,
  });
}

interface AddItemInput {
  category: Category;
  name: string;
  description?: string;
  condition?: string;
  grade?: string;
  purchase_price?: number;
  purchase_date?: string;
  estimated_value?: number;
  notes?: string;
  for_trade?: boolean;
  trade_description?: string;
}

export function useAddItem() {
  const queryClient = useQueryClient();
  const profile = useAuthStore((s) => s.profile);

  return useMutation({
    mutationFn: async (input: AddItemInput): Promise<CollectionItem> => {
      if (DEMO_MODE) {
        const newItem: CollectionItem = {
          id: `item-${Date.now()}`,
          user_id: profile!.id,
          category: input.category,
          name: input.name,
          description: input.description ?? null,
          condition: (input.condition as CollectionItem["condition"]) ?? null,
          grade: input.grade ?? null,
          purchase_price: input.purchase_price ?? null,
          purchase_date: input.purchase_date ?? null,
          estimated_value: input.estimated_value ?? null,
          photo_urls: [],
          notes: input.notes ?? null,
          for_trade: input.for_trade ?? false,
          trade_description: input.trade_description ?? null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        return newItem;
      }
      const { data, error } = await supabase
        .from("collection_items")
        .insert({ ...input, user_id: profile!.id })
        .select()
        .single();
      if (error) throw error;
      return data as CollectionItem;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collection"] });
    },
  });
}

export function useDeleteItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      if (DEMO_MODE) return;
      const { error } = await supabase.from("collection_items").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collection"] });
    },
  });
}
