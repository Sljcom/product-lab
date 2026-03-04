import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { todayUTC } from '@/lib/utils'

export interface LeaderboardEntry {
  userId: string
  username: string
  wpm: number
  accuracy: number
  rank: number
}

export function useDailyLeaderboard(limit = 50) {
  return useQuery({
    queryKey: ['daily-leaderboard', todayUTC(), limit],
    queryFn: async (): Promise<LeaderboardEntry[]> => {
      const today = todayUTC()
      const { data, error } = await supabase
        .from('daily_leaderboard')
        .select('user_id, wpm, accuracy, rank, profiles!inner(username)')
        .eq('race_date', today)
        .order('wpm', { ascending: false })
        .limit(limit)

      if (error || !data) return []

      return (data as Array<{ user_id: string; wpm: number; accuracy: number; rank: number | null; profiles: { username: string } }>).map((row, i) => ({
        userId: row.user_id,
        username: row.profiles.username,
        wpm: row.wpm,
        accuracy: row.accuracy,
        rank: row.rank ?? i + 1,
      }))
    },
    staleTime: 1000 * 30, // 30 seconds
  })
}
