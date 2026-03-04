import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase, DEMO_MODE } from "@/lib/supabase";
import type { Story, StoryNode, StoryWithNodes } from "@/types/story";

const DEMO_STORY: StoryWithNodes = {
  id: "demo-1",
  user_id: "demo-user",
  title: "The Dragon in Dad's Garden",
  opening_scene_id: "node-1",
  is_public: false,
  share_slug: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  nodes: [
    {
      id: "node-1",
      story_id: "demo-1",
      parent_node_id: null,
      parent_choice_index: null,
      content:
        "The last dragon in the world came to live in Dad's backyard one Tuesday morning. It was small — about the size of a golden retriever — with emerald-green scales and eyes like amber lanterns. What do you do?",
      choice_a_label: "Bring it some of Dad's leftover pasta",
      choice_b_label: "Hide inside and watch through the window",
      is_leaf: false,
      created_at: new Date().toISOString(),
    },
    {
      id: "node-2",
      story_id: "demo-1",
      parent_node_id: "node-1",
      parent_choice_index: 0,
      content:
        'You crept out with a bowl of cold spaghetti. The dragon sniffed it cautiously, then ate the whole thing in one gulp — and sneezed a tiny flame! A small note appeared in the smoke: "More pasta = I show you something wonderful." Do you...',
      choice_a_label: "Get more pasta immediately",
      choice_b_label: "Ask the dragon what the wonderful thing is first",
      is_leaf: false,
      created_at: new Date().toISOString(),
    },
    {
      id: "node-3",
      story_id: "demo-1",
      parent_node_id: "node-1",
      parent_choice_index: 1,
      content:
        "From behind the curtain, you watched the dragon curl up under the apple tree and fall fast asleep. Hours passed. When you finally worked up the courage to look outside again, there was something glowing buried in the garden next to where it slept. Do you...",
      choice_a_label: "Dig it up",
      choice_b_label: "Wake the dragon and ask about it",
      is_leaf: false,
      created_at: new Date().toISOString(),
    },
    {
      id: "node-4",
      story_id: "demo-1",
      parent_node_id: "node-2",
      parent_choice_index: 0,
      content:
        "The dragon led you to a hidden door behind the old oak tree that you had never noticed before. Behind it was a tunnel that smelled of warm bread and old books. This is where your story continues next time...",
      choice_a_label: null,
      choice_b_label: null,
      is_leaf: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "node-5",
      story_id: "demo-1",
      parent_node_id: "node-2",
      parent_choice_index: 1,
      content:
        '"Something wonderful," the dragon said in a voice like crackling autumn leaves, "is different for everyone. For me, it is this." It breathed a perfect smoke ring that held the shape of your house — and then flew away, never to be seen again. THE END.',
      choice_a_label: null,
      choice_b_label: null,
      is_leaf: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "node-6",
      story_id: "demo-1",
      parent_node_id: "node-3",
      parent_choice_index: 0,
      content:
        "You dug carefully and found a small golden egg, warm to the touch. The dragon woke up, smiled (dragons can smile, it turns out), and said: \"I left that for you. Inside is the beginning of your next adventure.\" The egg started to crack...",
      choice_a_label: null,
      choice_b_label: null,
      is_leaf: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "node-7",
      story_id: "demo-1",
      parent_node_id: "node-3",
      parent_choice_index: 1,
      content:
        "\"Oh, that?\" the dragon said sleepily. \"That's just my heart. I leave it in gardens sometimes. It makes flowers grow better.\" By morning, the garden had bloomed with flowers you had never seen before — each one a different color of flame. THE END.",
      choice_a_label: null,
      choice_b_label: null,
      is_leaf: true,
      created_at: new Date().toISOString(),
    },
  ],
};

export function useStory(storyId: string | undefined) {
  return useQuery({
    queryKey: ["story", storyId],
    queryFn: async (): Promise<StoryWithNodes | null> => {
      if (!storyId) return null;
      if (DEMO_MODE || storyId.startsWith("demo-")) return DEMO_STORY;

      const { data: story, error: storyError } = await supabase
        .from("stories")
        .select("*")
        .eq("id", storyId)
        .single();
      if (storyError) throw storyError;

      const { data: nodes, error: nodesError } = await supabase
        .from("story_nodes")
        .select("*")
        .eq("story_id", storyId)
        .order("created_at", { ascending: true });
      if (nodesError) throw nodesError;

      return { ...(story as Story), nodes: (nodes as StoryNode[]) ?? [] };
    },
    enabled: !!storyId,
  });
}

export function useStoryBySlug(slug: string | undefined) {
  return useQuery({
    queryKey: ["story-slug", slug],
    queryFn: async (): Promise<StoryWithNodes | null> => {
      if (!slug) return null;
      if (slug === "magical-library-demo" || DEMO_MODE) return DEMO_STORY;

      const { data: story, error: storyError } = await supabase
        .from("stories")
        .select("*")
        .eq("share_slug", slug)
        .eq("is_public", true)
        .single();
      if (storyError) throw storyError;

      const { data: nodes, error: nodesError } = await supabase
        .from("story_nodes")
        .select("*")
        .eq("story_id", story.id)
        .order("created_at", { ascending: true });
      if (nodesError) throw nodesError;

      return { ...(story as Story), nodes: (nodes as StoryNode[]) ?? [] };
    },
    enabled: !!slug,
  });
}

export function useUpdateNode() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      nodeId: string;
      storyId: string;
      changes: Partial<StoryNode>;
    }) => {
      if (DEMO_MODE) return;
      const { error } = await supabase
        .from("story_nodes")
        .update(data.changes)
        .eq("id", data.nodeId);
      if (error) throw error;
    },
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["story", variables.storyId],
      });
    },
  });
}

export function useAddChoices() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      parentNodeId: string;
      storyId: string;
      choiceALabel: string;
      choiceBLabel: string;
    }) => {
      if (DEMO_MODE) return;

      // Update parent node to add choices
      await supabase
        .from("story_nodes")
        .update({
          choice_a_label: data.choiceALabel,
          choice_b_label: data.choiceBLabel,
          is_leaf: false,
        })
        .eq("id", data.parentNodeId);

      // Create two child nodes
      await supabase.from("story_nodes").insert([
        {
          story_id: data.storyId,
          parent_node_id: data.parentNodeId,
          parent_choice_index: 0,
          content: "",
          is_leaf: true,
        },
        {
          story_id: data.storyId,
          parent_node_id: data.parentNodeId,
          parent_choice_index: 1,
          content: "",
          is_leaf: true,
        },
      ]);
    },
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["story", variables.storyId],
      });
    },
  });
}
