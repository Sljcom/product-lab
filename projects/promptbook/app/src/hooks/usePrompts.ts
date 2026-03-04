import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { localPrompts } from '@/lib/storage';
import { useAuth } from './useAuth';
import type { Prompt, PromptFormData } from '@/types/prompt.types';

const PROMPTS_KEY = ['prompts'];

export function usePrompts() {
  const { user } = useAuth();

  return useQuery<Prompt[]>({
    queryKey: PROMPTS_KEY,
    queryFn: async () => {
      if (user && isSupabaseConfigured && supabase) {
        const { data, error } = await supabase
          .from('prompts')
          .select('*, prompt_tags(tag:tags(*))')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;

        return (data ?? []).map((row) => ({
          ...row,
          tags: (row.prompt_tags as { tag: { id: string; name: string; color?: string; user_id: string } }[])
            ?.map((pt) => pt.tag) ?? [],
        })) as Prompt[];
      }
      // Guest mode — localStorage
      return localPrompts.getAll();
    },
  });
}

export function useCreatePrompt() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: PromptFormData): Promise<Prompt> => {
      if (user && isSupabaseConfigured && supabase) {
        const now = new Date().toISOString();
        const { data: row, error } = await supabase
          .from('prompts')
          .insert({
            user_id: user.id,
            title: data.title,
            body: data.body,
            description: data.description ?? null,
            ai_model: data.ai_model ?? null,
            is_public: data.is_public ?? false,
          })
          .select()
          .single();

        if (error) throw error;

        // Insert tags
        if (data.tag_names && data.tag_names.length > 0 && row) {
          await upsertTags(user.id, row.id, data.tag_names);
        }

        return { ...row, tags: [], created_at: row.created_at ?? now, updated_at: row.updated_at ?? now };
      }

      const created = localPrompts.create(data);
      if (!created) throw new Error('Prompt limit reached. Sign up for free to sync unlimited prompts.');
      return created;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PROMPTS_KEY }),
  });
}

export function useUpdatePrompt() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: PromptFormData & { id: string }): Promise<Prompt> => {
      if (user && isSupabaseConfigured && supabase) {
        const { data: row, error } = await supabase
          .from('prompts')
          .update({
            title: data.title,
            body: data.body,
            description: data.description ?? null,
            ai_model: data.ai_model ?? null,
            is_public: data.is_public ?? false,
            updated_at: new Date().toISOString(),
          })
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;

        if (data.tag_names && row) {
          await upsertTags(user.id, row.id, data.tag_names);
        }

        return { ...row, tags: [] };
      }

      const updated = localPrompts.update(id, data);
      if (!updated) throw new Error('Prompt not found');
      return updated;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PROMPTS_KEY }),
  });
}

export function useDeletePrompt() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      if (user && isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('prompts').delete().eq('id', id);
        if (error) throw error;
        return;
      }
      localPrompts.delete(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PROMPTS_KEY }),
  });
}

async function upsertTags(userId: string, promptId: string, tagNames: string[]) {
  if (!supabase) return;

  // Delete existing prompt_tags
  await supabase.from('prompt_tags').delete().eq('prompt_id', promptId);

  if (tagNames.length === 0) return;

  // Upsert tags
  const tagInserts = tagNames.map((name) => ({ user_id: userId, name: name.toLowerCase().trim() }));
  const { data: tags } = await supabase
    .from('tags')
    .upsert(tagInserts, { onConflict: 'user_id,name' })
    .select('id, name');

  if (!tags || tags.length === 0) return;

  // Insert prompt_tags
  const promptTagInserts = tags.map((tag) => ({ prompt_id: promptId, tag_id: tag.id }));
  await supabase.from('prompt_tags').insert(promptTagInserts);
}
