import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/useAuthStore'
import { useUIStore } from '@/stores/useUIStore'
import type { Circle, CircleMember, Profile } from '@/types/database'

export function useMyCircles() {
  const { user } = useAuthStore()

  return useQuery({
    queryKey: ['circles', user?.id],
    queryFn: async (): Promise<(Circle & { role: CircleMember['role'] })[]> => {
      if (!user) return []

      const { data, error } = await supabase
        .from('circle_members')
        .select('role, circles(*)')
        .eq('user_id', user.id)

      if (error) throw error

      return (data ?? []).map((row) => ({
        ...(row.circles as unknown as Circle),
        role: row.role,
      }))
    },
    enabled: !!user,
  })
}

export function useCircle() {
  const { activeCircleId } = useUIStore()

  return useQuery({
    queryKey: ['circle', activeCircleId],
    queryFn: async (): Promise<Circle | null> => {
      if (!activeCircleId) return null

      const { data, error } = await supabase
        .from('circles')
        .select('*')
        .eq('id', activeCircleId)
        .single()

      if (error) throw error
      return data
    },
    enabled: !!activeCircleId,
  })
}

export function useCircleMembers() {
  const { activeCircleId } = useUIStore()

  return useQuery({
    queryKey: ['circle-members', activeCircleId],
    queryFn: async (): Promise<CircleMember[]> => {
      if (!activeCircleId) return []

      const { data, error } = await supabase
        .from('circle_members')
        .select('*, profile:profiles(*)')
        .eq('circle_id', activeCircleId)
        .order('joined_at', { ascending: true })

      if (error) throw error

      return (data ?? []).map((row) => ({
        ...row,
        profile: row.profile as unknown as Profile,
      }))
    },
    enabled: !!activeCircleId,
  })
}

export function useCreateCircle() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const { setActiveCircleId } = useUIStore()

  return useMutation({
    mutationFn: async ({ name }: { name: string }) => {
      if (!user) throw new Error('Not authenticated')

      const { data: circle, error: circleError } = await supabase
        .from('circles')
        .insert({ name, created_by: user.id })
        .select()
        .single()

      if (circleError) throw circleError

      const { error: memberError } = await supabase
        .from('circle_members')
        .insert({
          circle_id: circle.id,
          user_id: user.id,
          role: 'admin',
        })

      if (memberError) throw memberError

      return circle as Circle
    },
    onSuccess: (circle) => {
      setActiveCircleId(circle.id)
      queryClient.invalidateQueries({ queryKey: ['circles'] })
    },
  })
}

export function useMyRole() {
  const { user } = useAuthStore()
  const { activeCircleId } = useUIStore()

  return useQuery({
    queryKey: ['my-role', activeCircleId, user?.id],
    queryFn: async (): Promise<CircleMember['role'] | null> => {
      if (!user || !activeCircleId) return null

      const { data, error } = await supabase
        .from('circle_members')
        .select('role')
        .eq('circle_id', activeCircleId)
        .eq('user_id', user.id)
        .single()

      if (error) return null
      return data.role
    },
    enabled: !!user && !!activeCircleId,
  })
}
