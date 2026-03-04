import { useQuery } from '@tanstack/react-query';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useAuth } from './useAuth';
import { localPrompts } from '@/lib/storage';
import type { Tag } from '@/types/prompt.types';

export function useTags() {
  const { user } = useAuth();

  return useQuery<Tag[]>({
    queryKey: ['tags', user?.id],
    queryFn: async () => {
      if (user && isSupabaseConfigured && supabase) {
        const { data, error } = await supabase
          .from('tags')
          .select('*')
          .eq('user_id', user.id)
          .order('name');
        if (error) throw error;
        return data ?? [];
      }
      // Derive tags from local prompts
      const allPrompts = localPrompts.getAll();
      const tagMap = new Map<string, Tag>();
      allPrompts.forEach((p) => {
        p.tags.forEach((t) => tagMap.set(t.id, t));
      });
      return Array.from(tagMap.values());
    },
  });
}
