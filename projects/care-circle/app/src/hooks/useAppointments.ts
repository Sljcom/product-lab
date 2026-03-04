import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/useAuthStore'
import { useUIStore } from '@/stores/useUIStore'
import type { Appointment, Profile } from '@/types/database'
import type { AddAppointmentFormData } from '@/lib/validators'

export function useAppointments() {
  const { activeCircleId } = useUIStore()

  return useQuery({
    queryKey: ['appointments', activeCircleId],
    queryFn: async (): Promise<Appointment[]> => {
      if (!activeCircleId) return []

      const { data, error } = await supabase
        .from('appointments')
        .select('*, assigned_profile:profiles!appointments_assigned_to_fkey(*)')
        .eq('circle_id', activeCircleId)
        .gte('date_time', new Date().toISOString())
        .order('date_time', { ascending: true })

      if (error) throw error

      return (data ?? []).map((row) => ({
        ...row,
        assigned_profile: row.assigned_profile as unknown as Profile | undefined,
      }))
    },
    enabled: !!activeCircleId,
  })
}

export function useAddAppointment() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async (formData: AddAppointmentFormData & { assigned_to?: string }) => {
      if (!user || !activeCircleId) throw new Error('Not authenticated or no circle')

      const { data, error } = await supabase
        .from('appointments')
        .insert({
          circle_id: activeCircleId,
          title: formData.title,
          date_time: formData.date_time,
          location: formData.location ?? null,
          notes: formData.notes ?? null,
          assigned_to: formData.assigned_to ?? null,
          created_by: user.id,
        })
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments', activeCircleId] })
      queryClient.invalidateQueries({ queryKey: ['feed', activeCircleId] })
    },
  })
}

export function useDeleteAppointment() {
  const queryClient = useQueryClient()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async (appointmentId: string) => {
      const { error } = await supabase
        .from('appointments')
        .delete()
        .eq('id', appointmentId)

      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments', activeCircleId] })
    },
  })
}
