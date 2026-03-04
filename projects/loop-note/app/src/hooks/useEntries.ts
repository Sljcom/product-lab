import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase, DEMO_MODE } from '@/lib/supabase'
import type { JournalEntry, NewJournalEntry } from '@/types/entry'
import { useAuthStore } from '@/stores/useAuthStore'
import { DEMO_ENTRIES } from '@/lib/demoData'

async function fetchEntries(userId: string): Promise<JournalEntry[]> {
  if (DEMO_MODE) return DEMO_ENTRIES

  const { data, error } = await supabase
    .from('journal_entries')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data ?? []) as JournalEntry[]
}

async function createEntry(entry: NewJournalEntry, userId: string): Promise<JournalEntry> {
  if (DEMO_MODE) {
    return {
      ...entry,
      id: crypto.randomUUID(),
      user_id: userId,
      created_at: new Date().toISOString(),
    }
  }

  const { data, error } = await supabase
    .from('journal_entries')
    .insert({ ...entry, user_id: userId })
    .select()
    .single()

  if (error) throw error
  return data as JournalEntry
}

async function deleteEntry(id: string): Promise<void> {
  if (DEMO_MODE) return

  const { error } = await supabase.from('journal_entries').delete().eq('id', id)
  if (error) throw error
}

export function useEntries() {
  const user = useAuthStore((s) => s.user)
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['entries', user?.id],
    queryFn: () => fetchEntries(user!.id),
    enabled: !!user,
  })

  const createMutation = useMutation({
    mutationFn: (entry: NewJournalEntry) => createEntry(entry, user!.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['entries', user?.id] }),
  })

  const deleteMutation = useMutation({
    mutationFn: deleteEntry,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['entries', user?.id] }),
  })

  return {
    entries: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    createEntry: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    deleteEntry: deleteMutation.mutateAsync,
  }
}
