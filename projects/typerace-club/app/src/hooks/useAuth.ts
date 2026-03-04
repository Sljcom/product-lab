import { useEffect } from 'react'
import { useAuthStore } from '@/store/auth.store'
import { supabase } from '@/lib/supabase'
import type { UserProfile } from '@/types/user.types'

function mapProfile(row: Record<string, unknown>): UserProfile {
  return {
    id: row.id as string,
    username: row.username as string,
    wpmBest: row.wpm_best as number,
    wpmAvg: row.wpm_avg as number,
    racesCount: row.races_count as number,
    streak: row.streak as number,
    streakLastDate: row.streak_last_date as string | null,
    isPro: row.is_pro as boolean,
    proUntil: row.pro_until as string | null,
    createdAt: row.created_at as string,
  }
}

export function useAuthInit() {
  const { setSession, setProfile, setLoading, reset } = useAuthStore()

  useEffect(() => {
    let mounted = true

    async function init() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!mounted) return

      setSession(session)

      if (session?.user) {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()
        if (mounted && data) setProfile(mapProfile(data as Record<string, unknown>))
      }

      setLoading(false)
    }

    void init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return
      setSession(session)

      if (event === 'SIGNED_OUT') {
        reset()
      } else if (session?.user) {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()
        if (mounted && data) setProfile(mapProfile(data as Record<string, unknown>))
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [setSession, setProfile, setLoading, reset])
}

export function useAuth() {
  return useAuthStore()
}
