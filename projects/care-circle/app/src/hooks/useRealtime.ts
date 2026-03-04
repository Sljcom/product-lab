import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { useUIStore } from '@/stores/useUIStore'

export function useRealtimeCircle() {
  const { activeCircleId } = useUIStore()
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!activeCircleId) return

    const channel = supabase
      .channel(`circle-${activeCircleId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'medication_logs', filter: `circle_id=eq.${activeCircleId}` },
        () => {
          queryClient.invalidateQueries({ queryKey: ['med-logs-today', activeCircleId] })
          queryClient.invalidateQueries({ queryKey: ['med-summary', activeCircleId] })
          queryClient.invalidateQueries({ queryKey: ['feed', activeCircleId] })
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'notes', filter: `circle_id=eq.${activeCircleId}` },
        () => {
          queryClient.invalidateQueries({ queryKey: ['notes', activeCircleId] })
          queryClient.invalidateQueries({ queryKey: ['feed', activeCircleId] })
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks', filter: `circle_id=eq.${activeCircleId}` },
        () => {
          queryClient.invalidateQueries({ queryKey: ['tasks', activeCircleId] })
          queryClient.invalidateQueries({ queryKey: ['feed', activeCircleId] })
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'appointments', filter: `circle_id=eq.${activeCircleId}` },
        () => {
          queryClient.invalidateQueries({ queryKey: ['appointments', activeCircleId] })
          queryClient.invalidateQueries({ queryKey: ['feed', activeCircleId] })
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'medications', filter: `circle_id=eq.${activeCircleId}` },
        () => {
          queryClient.invalidateQueries({ queryKey: ['medications', activeCircleId] })
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'circle_members', filter: `circle_id=eq.${activeCircleId}` },
        () => {
          queryClient.invalidateQueries({ queryKey: ['circle-members', activeCircleId] })
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [activeCircleId, queryClient])
}
