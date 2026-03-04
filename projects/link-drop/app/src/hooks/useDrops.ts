import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { DEMO_DROPS, DEMO_LINKS } from "@/lib/demo-data";
import { generateId } from "@/lib/utils";
import type { Drop, Link } from "@/types/drop";

const IS_DEMO = import.meta.env.VITE_DEMO_MODE === "true";

export function useDrops(userId?: string) {
  return useQuery({
    queryKey: ["drops", userId],
    queryFn: async (): Promise<Drop[]> => {
      if (IS_DEMO) return DEMO_DROPS;
      const { data, error } = await supabase
        .from("drops")
        .select("*, profiles(*)")
        .eq("user_id", userId!)
        .order("position", { ascending: true });
      if (error) throw error;
      return (data ?? []) as Drop[];
    },
    enabled: !!userId,
  });
}

export function useDrop(dropId?: string) {
  return useQuery({
    queryKey: ["drop", dropId],
    queryFn: async (): Promise<Drop | null> => {
      if (IS_DEMO) return DEMO_DROPS.find((d) => d.id === dropId) ?? null;
      const { data, error } = await supabase
        .from("drops")
        .select("*, profiles(*)")
        .eq("id", dropId!)
        .single();
      if (error) throw error;
      return data as Drop;
    },
    enabled: !!dropId,
  });
}

export function useDropLinks(dropId?: string) {
  return useQuery({
    queryKey: ["drop-links", dropId],
    queryFn: async (): Promise<Link[]> => {
      if (IS_DEMO) return DEMO_LINKS[dropId!] ?? [];
      const { data, error } = await supabase
        .from("links")
        .select("*, link_tags(tags(*))")
        .eq("drop_id", dropId!)
        .order("position", { ascending: true });
      if (error) throw error;
      return (data ?? []) as Link[];
    },
    enabled: !!dropId,
  });
}

export function useCreateDrop() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      title: string;
      description: string;
      is_public: boolean;
      user_id: string;
    }): Promise<Drop> => {
      if (IS_DEMO) {
        const newDrop: Drop = {
          id: generateId(),
          ...input,
          cover_url: null,
          position: DEMO_DROPS.length,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          link_count: 0,
          follower_count: 0,
        };
        DEMO_DROPS.push(newDrop);
        return newDrop;
      }
      const { data, error } = await supabase
        .from("drops")
        .insert(input)
        .select()
        .single();
      if (error) throw error;
      return data as Drop;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["drops"] });
    },
  });
}

export function useSaveLink() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      drop_id: string;
      user_id: string;
      url: string;
      title: string;
      description: string;
      og_image_url: string | null;
      favicon_url: string | null;
      domain: string;
      tags?: string[];
    }): Promise<Link> => {
      if (IS_DEMO) {
        const newLink: Link = {
          id: generateId(),
          drop_id: input.drop_id,
          user_id: input.user_id,
          url: input.url,
          title: input.title,
          description: input.description,
          og_image_url: input.og_image_url,
          favicon_url: input.favicon_url,
          domain: input.domain,
          position: (DEMO_LINKS[input.drop_id]?.length ?? 0),
          created_at: new Date().toISOString(),
          tags: [],
        };
        if (!DEMO_LINKS[input.drop_id]) {
          DEMO_LINKS[input.drop_id] = [];
        }
        DEMO_LINKS[input.drop_id]!.push(newLink);
        return newLink;
      }
      const { data, error } = await supabase
        .from("links")
        .insert({
          drop_id: input.drop_id,
          user_id: input.user_id,
          url: input.url,
          title: input.title,
          description: input.description,
          og_image_url: input.og_image_url,
          favicon_url: input.favicon_url,
          domain: input.domain,
        })
        .select()
        .single();
      if (error) throw error;
      return data as Link;
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: ["drop-links", variables.drop_id] });
      void queryClient.invalidateQueries({ queryKey: ["drops"] });
    },
  });
}

export function useDeleteLink() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: { linkId: string; dropId: string }) => {
      if (IS_DEMO) {
        const links = DEMO_LINKS[input.dropId];
        if (links) {
          const idx = links.findIndex((l) => l.id === input.linkId);
          if (idx !== -1) links.splice(idx, 1);
        }
        return;
      }
      const { error } = await supabase
        .from("links")
        .delete()
        .eq("id", input.linkId);
      if (error) throw error;
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: ["drop-links", variables.dropId] });
      void queryClient.invalidateQueries({ queryKey: ["drops"] });
    },
  });
}
