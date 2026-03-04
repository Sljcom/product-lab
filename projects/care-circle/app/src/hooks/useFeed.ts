import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { useUIStore } from '@/stores/useUIStore'
import type { FeedItem, MedicationLog, Note, Task, Appointment, Profile, Medication, NoteReaction } from '@/types/database'

export function useFeed() {
  const { activeCircleId } = useUIStore()

  return useQuery({
    queryKey: ['feed', activeCircleId],
    queryFn: async (): Promise<FeedItem[]> => {
      if (!activeCircleId) return []

      // Fetch all recent activity in parallel
      const [medLogs, notes, tasks, appointments] = await Promise.all([
        supabase
          .from('medication_logs')
          .select('*, profile:profiles(*), medication:medications(*)')
          .eq('circle_id', activeCircleId)
          .order('given_at', { ascending: false })
          .limit(20),
        supabase
          .from('notes')
          .select('*, profile:profiles(*), reactions:note_reactions(*)')
          .eq('circle_id', activeCircleId)
          .order('created_at', { ascending: false })
          .limit(20),
        supabase
          .from('tasks')
          .select('*, completed_profile:profiles!tasks_completed_by_fkey(*)')
          .eq('circle_id', activeCircleId)
          .not('completed_at', 'is', null)
          .order('completed_at', { ascending: false })
          .limit(20),
        supabase
          .from('appointments')
          .select('*, assigned_profile:profiles!appointments_assigned_to_fkey(*)')
          .eq('circle_id', activeCircleId)
          .order('created_at', { ascending: false })
          .limit(20),
      ])

      const items: FeedItem[] = []

      // Map medication logs
      for (const row of medLogs.data ?? []) {
        items.push({
          id: `med-${row.id}`,
          type: 'medication_log',
          circle_id: activeCircleId,
          created_at: row.given_at,
          data: {
            ...row,
            profile: row.profile as unknown as Profile,
            medication: row.medication as unknown as Medication,
          } as MedicationLog,
        })
      }

      // Map notes
      for (const row of notes.data ?? []) {
        items.push({
          id: `note-${row.id}`,
          type: 'note',
          circle_id: activeCircleId,
          created_at: row.created_at,
          data: {
            ...row,
            profile: row.profile as unknown as Profile,
            reactions: row.reactions as unknown as NoteReaction[],
          } as Note,
        })
      }

      // Map completed tasks
      for (const row of tasks.data ?? []) {
        items.push({
          id: `task-${row.id}`,
          type: 'task_completed',
          circle_id: activeCircleId,
          created_at: row.completed_at as string,
          data: {
            ...row,
            completed_profile: row.completed_profile as unknown as Profile | undefined,
          } as Task,
        })
      }

      // Map appointments
      for (const row of appointments.data ?? []) {
        items.push({
          id: `apt-${row.id}`,
          type: 'appointment',
          circle_id: activeCircleId,
          created_at: row.created_at,
          data: {
            ...row,
            assigned_profile: row.assigned_profile as unknown as Profile | undefined,
          } as Appointment,
        })
      }

      // Sort all items by date descending
      items.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

      return items.slice(0, 50)
    },
    enabled: !!activeCircleId,
  })
}

export function useMedSummary() {
  const { activeCircleId } = useUIStore()
  const today = new Date()
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString()
  const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59).toISOString()

  return useQuery({
    queryKey: ['med-summary', activeCircleId],
    queryFn: async () => {
      if (!activeCircleId) return { total: 0, given: 0 }

      const [medsResult, logsResult] = await Promise.all([
        supabase
          .from('medications')
          .select('id', { count: 'exact' })
          .eq('circle_id', activeCircleId)
          .eq('is_active', true),
        supabase
          .from('medication_logs')
          .select('medication_id')
          .eq('circle_id', activeCircleId)
          .gte('given_at', startOfDay)
          .lte('given_at', endOfDay),
      ])

      const totalMeds = medsResult.count ?? 0
      const givenMedIds = new Set((logsResult.data ?? []).map((l) => l.medication_id))

      return { total: totalMeds, given: givenMedIds.size }
    },
    enabled: !!activeCircleId,
  })
}
