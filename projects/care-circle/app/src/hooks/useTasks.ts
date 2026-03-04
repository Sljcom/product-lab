import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/useAuthStore'
import { useUIStore } from '@/stores/useUIStore'
import type { Task, Profile } from '@/types/database'
import type { AddTaskFormData } from '@/lib/validators'

export function useTasks() {
  const { activeCircleId } = useUIStore()

  return useQuery({
    queryKey: ['tasks', activeCircleId],
    queryFn: async (): Promise<Task[]> => {
      if (!activeCircleId) return []

      const { data, error } = await supabase
        .from('tasks')
        .select(`
          *,
          assigned_profile:profiles!tasks_assigned_to_fkey(*),
          completed_profile:profiles!tasks_completed_by_fkey(*)
        `)
        .eq('circle_id', activeCircleId)
        .order('created_at', { ascending: false })

      if (error) throw error

      return (data ?? []).map((row) => ({
        ...row,
        assigned_profile: row.assigned_profile as unknown as Profile | undefined,
        completed_profile: row.completed_profile as unknown as Profile | undefined,
      }))
    },
    enabled: !!activeCircleId,
  })
}

export function useAddTask() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async (formData: AddTaskFormData & { assigned_to?: string }) => {
      if (!user || !activeCircleId) throw new Error('Not authenticated or no circle')

      const { data, error } = await supabase
        .from('tasks')
        .insert({
          circle_id: activeCircleId,
          title: formData.title,
          description: formData.description ?? null,
          due_date: formData.due_date ?? null,
          assigned_to: formData.assigned_to ?? null,
          created_by: user.id,
        })
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks', activeCircleId] })
      queryClient.invalidateQueries({ queryKey: ['feed', activeCircleId] })
    },
  })
}

export function useCompleteTask() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async (taskId: string) => {
      if (!user) throw new Error('Not authenticated')

      const { data, error } = await supabase
        .from('tasks')
        .update({
          completed_by: user.id,
          completed_at: new Date().toISOString(),
        })
        .eq('id', taskId)
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks', activeCircleId] })
      queryClient.invalidateQueries({ queryKey: ['feed', activeCircleId] })
    },
  })
}

export function useClaimTask() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async (taskId: string) => {
      if (!user) throw new Error('Not authenticated')

      const { data, error } = await supabase
        .from('tasks')
        .update({ assigned_to: user.id })
        .eq('id', taskId)
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks', activeCircleId] })
    },
  })
}

export function useDeleteTask() {
  const queryClient = useQueryClient()
  const { activeCircleId } = useUIStore()

  return useMutation({
    mutationFn: async (taskId: string) => {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId)

      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks', activeCircleId] })
    },
  })
}
