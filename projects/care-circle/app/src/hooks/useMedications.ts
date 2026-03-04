import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/useAuthStore'
import { useUIStore } from '@/stores/useUIStore'
import type { Medication, MedicationLog, Profile } from '@/types/database'
import type { AddMedicationFormData } from '@/lib/validators'
import { startOfDay, endOfDay } from 'date-fns'

export function useMedications() {
  const { activeCircleId } = useUIStore()

  return useQuery({
    queryKey: ['medications', activeCircleId],
    queryFn: async (): Promise<Medication[]> => {
      if (!activeCircleId) return []

      const { data, error } = await supabase
        .from('medications')
        .select('*')
        .eq('circle_id', activeCircleId)
        .eq('is_active', true)
        .order('name', { ascending: true })

      if (error) throw error
      return data ?? []
    },
    enabled: !!activeCircleId,
  })
}

export function useTodaysMedLogs() {
  const { activeCircleId } = useUIStore()
  const today = new Date()

  return useQuery({
    queryKey: ['med-logs-today', activeCircleId],
    queryFn: async (): Promise<MedicationLog[]> => {
      if (!activeCircleId) return []

      const { data, error } = await supabase
        .from('medication_logs')
        .select('*, profile:profiles(*), medication:medications(*)')
        .eq('circle_id', activeCircleId)
        .gte('given_at', startOfDay(today).toISOString())
        .lte('given_at', endOfDay(today).toISOString())
        .order('given_at', { ascending: false })

      if (error) throw error

      return (data ?? []).map((row) => ({
        ...row,
        profile: row.profile as unknown as Profile,
        medication: row.medication as unknown as Medication,
      }))
    },
    enabled: !!activeCircleId,
  })
}

export function useMedHistory(medicationId?: string) {
  const { activeCircleId } = useUIStore()

  return useQuery({
    queryKey: ['med-history', activeCircleId, medicationId],
    queryFn: async (): Promise<MedicationLog[]> => {
      if (!activeCircleId) return []

      let query = supabase
        .from('medication_logs')
        .select('*, profile:profiles(*), medication:medications(*)')
        .eq('circle_id', activeCircleId)
        .order('given_at', { ascending: false })
        .limit(50)

      if (medicationId) {
        query = query.eq('medication_id', medicationId)
      }

      const { data, error } = await query

      if (error) throw error

      return (data ?? []).map((row) => ({
        ...row,
        profile: row.profile as unknown as Profile,
        medication: row.medication as unknown as Medication,
      }))
    },
    enabled: !!activeCircleId,
  })
}

export function useMarkMedGiven() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async ({ medicationId, notes }: { medicationId: string; notes?: string }) => {
      if (!user || !activeCircleId) throw new Error('Not authenticated or no circle')

      const { data, error } = await supabase
        .from('medication_logs')
        .insert({
          medication_id: medicationId,
          circle_id: activeCircleId,
          given_by: user.id,
          given_at: new Date().toISOString(),
          notes: notes ?? null,
        })
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['med-logs-today', activeCircleId] })
      queryClient.invalidateQueries({ queryKey: ['med-history', activeCircleId] })
      queryClient.invalidateQueries({ queryKey: ['feed', activeCircleId] })
    },
  })
}

export function useAddMedication() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async (formData: AddMedicationFormData) => {
      if (!user || !activeCircleId) throw new Error('Not authenticated or no circle')

      const { data, error } = await supabase
        .from('medications')
        .insert({
          circle_id: activeCircleId,
          name: formData.name,
          dosage: formData.dosage,
          frequency: formData.frequency,
          time_of_day: formData.time_of_day,
          notes: formData.notes ?? null,
          created_by: user.id,
        })
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['medications', activeCircleId] })
    },
  })
}
