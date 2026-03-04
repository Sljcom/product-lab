import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/useAuthStore'
import { useUIStore } from '@/stores/useUIStore'
import type { Note, NoteReaction, Profile, ReactionType } from '@/types/database'

export function useNotes() {
  const { activeCircleId } = useUIStore()

  return useQuery({
    queryKey: ['notes', activeCircleId],
    queryFn: async (): Promise<Note[]> => {
      if (!activeCircleId) return []

      const { data, error } = await supabase
        .from('notes')
        .select('*, profile:profiles(*), reactions:note_reactions(*)')
        .eq('circle_id', activeCircleId)
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error

      return (data ?? []).map((row) => ({
        ...row,
        profile: row.profile as unknown as Profile,
        reactions: row.reactions as unknown as NoteReaction[],
      }))
    },
    enabled: !!activeCircleId,
  })
}

export function useAddNote() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async ({ content }: { content: string }) => {
      if (!user || !activeCircleId) throw new Error('Not authenticated or no circle')

      const { data, error } = await supabase
        .from('notes')
        .insert({
          circle_id: activeCircleId,
          author_id: user.id,
          content,
        })
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes', activeCircleId] })
      queryClient.invalidateQueries({ queryKey: ['feed', activeCircleId] })
    },
  })
}

export function useToggleReaction() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async ({ noteId, type }: { noteId: string; type: ReactionType }) => {
      if (!user) throw new Error('Not authenticated')

      // Check if reaction already exists
      const { data: existing } = await supabase
        .from('note_reactions')
        .select('id')
        .eq('note_id', noteId)
        .eq('user_id', user.id)
        .eq('type', type)
        .maybeSingle()

      if (existing) {
        // Remove reaction
        const { error } = await supabase
          .from('note_reactions')
          .delete()
          .eq('id', existing.id)

        if (error) throw error
        return { action: 'removed' as const }
      } else {
        // Add reaction
        const { error } = await supabase
          .from('note_reactions')
          .insert({
            note_id: noteId,
            user_id: user.id,
            type,
          })

        if (error) throw error
        return { action: 'added' as const }
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes', activeCircleId] })
    },
  })
}
