import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase, DEMO_MODE } from "@/lib/supabase";
import type { Story } from "@/types/story";

const DEMO_STORIES: Story[] = [
  {
    id: "demo-1",
    user_id: "demo-user",
    title: "The Dragon in Dad's Garden",
    opening_scene_id: "node-1",
    is_public: false,
    share_slug: null,
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
    node_count: 7,
  },
  {
    id: "demo-2",
    user_id: "demo-user",
    title: "The Magical Library",
    opening_scene_id: "node-10",
    is_public: true,
    share_slug: "magical-library-demo",
    created_at: new Date(Date.now() - 86400000 * 7).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    node_count: 12,
  },
];

export function useStories(userId: string | null | undefined) {
  return useQuery({
    queryKey: ["stories", userId],
    queryFn: async (): Promise<Story[]> => {
      if (!userId) return [];
      if (DEMO_MODE) return DEMO_STORIES;

      const { data, error } = await supabase
        .from("stories")
        .select("*, node_count:story_nodes(count)")
        .eq("user_id", userId)
        .order("updated_at", { ascending: false });

      if (error) throw error;
      return (data as Story[]) ?? [];
    },
    enabled: !!userId,
  });
}

export function useCreateStory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      openingContent: string;
      choiceALabel: string;
      choiceBLabel: string;
      userId: string;
    }) => {
      if (DEMO_MODE) {
        return { id: `demo-${Date.now()}`, ...data };
      }

      // 1. Create the story
      const { data: story, error: storyError } = await supabase
        .from("stories")
        .insert({ title: data.title, user_id: data.userId })
        .select()
        .single();
      if (storyError) throw storyError;

      // 2. Create the opening node
      const { data: node, error: nodeError } = await supabase
        .from("story_nodes")
        .insert({
          story_id: story.id,
          content: data.openingContent,
          choice_a_label: data.choiceALabel,
          choice_b_label: data.choiceBLabel,
          is_leaf: false,
        })
        .select()
        .single();
      if (nodeError) throw nodeError;

      // 3. Update story with opening_scene_id
      await supabase
        .from("stories")
        .update({ opening_scene_id: node.id })
        .eq("id", story.id);

      // 4. Create two child nodes
      await supabase.from("story_nodes").insert([
        {
          story_id: story.id,
          parent_node_id: node.id,
          parent_choice_index: 0,
          content: "",
          is_leaf: true,
        },
        {
          story_id: story.id,
          parent_node_id: node.id,
          parent_choice_index: 1,
          content: "",
          is_leaf: true,
        },
      ]);

      return story as Story;
    },
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["stories", variables.userId],
      });
    },
  });
}

export function useDeleteStory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      storyId,
      userId,
    }: {
      storyId: string;
      userId: string;
    }) => {
      if (DEMO_MODE) return;
      const { error } = await supabase
        .from("stories")
        .delete()
        .eq("id", storyId)
        .eq("user_id", userId);
      if (error) throw error;
    },
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["stories", variables.userId],
      });
    },
  });
}
