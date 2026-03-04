import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/features/auth/useAuth";
import type { Deck, Question } from "@/types/database";

export function useMyDecks() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["decks", "mine", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("decks")
        .select("*")
        .eq("owner_id", user.id)
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data as Deck[];
    },
    enabled: !!user,
  });
}

export function useDeck(deckId: string | undefined) {
  return useQuery({
    queryKey: ["deck", deckId],
    queryFn: async () => {
      if (!deckId) return null;
      const { data, error } = await supabase
        .from("decks")
        .select("*")
        .eq("id", deckId)
        .single();
      if (error) throw error;
      return data as Deck;
    },
    enabled: !!deckId,
  });
}

export function useDeckQuestions(deckId: string | undefined) {
  return useQuery({
    queryKey: ["questions", deckId],
    queryFn: async () => {
      if (!deckId) return [];
      const { data, error } = await supabase
        .from("questions")
        .select("*")
        .eq("deck_id", deckId)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data as Question[];
    },
    enabled: !!deckId,
  });
}

export function useCreateDeck() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (input: { title: string; description?: string; category?: string; is_public?: boolean }) => {
      if (!user) throw new Error("Not authenticated");
      const { data, error } = await supabase
        .from("decks")
        .insert({ ...input, owner_id: user.id })
        .select()
        .single();
      if (error) throw error;
      return data as Deck;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
  });
}

export function useUpdateDeck() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...input }: { id: string; title?: string; description?: string; category?: string; is_public?: boolean }) => {
      const { data, error } = await supabase
        .from("decks")
        .update({ ...input, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data as Deck;
    },
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: ["decks"] });
      void queryClient.invalidateQueries({ queryKey: ["deck", data.id] });
    },
  });
}

export function useDeleteDeck() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (deckId: string) => {
      const { error } = await supabase.from("decks").delete().eq("id", deckId);
      if (error) throw error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
  });
}

export function useAddQuestion() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: { deck_id: string; question_text: string; options: [string, string, string, string]; correct_index: number; difficulty?: string; time_limit?: number; sort_order?: number }) => {
      const { data, error } = await supabase
        .from("questions")
        .insert(input)
        .select()
        .single();
      if (error) throw error;

      await supabase.rpc("update_question_count", { deck_id_input: input.deck_id });

      return data as Question;
    },
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: ["questions", data.deck_id] });
      void queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
  });
}

export function useUpdateQuestion() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, deck_id, ...input }: { id: string; deck_id: string; question_text?: string; options?: [string, string, string, string]; correct_index?: number; difficulty?: string; time_limit?: number }) => {
      const { data, error } = await supabase
        .from("questions")
        .update(input)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return { ...data, deck_id } as Question;
    },
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: ["questions", data.deck_id] });
    },
  });
}

export function useDeleteQuestion() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, deckId }: { id: string; deckId: string }) => {
      const { error } = await supabase.from("questions").delete().eq("id", id);
      if (error) throw error;

      await supabase.rpc("update_question_count", { deck_id_input: deckId });

      return deckId;
    },
    onSuccess: (deckId) => {
      void queryClient.invalidateQueries({ queryKey: ["questions", deckId] });
      void queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
  });
}
