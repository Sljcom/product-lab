import { supabase, isSupabaseEnabled } from './supabase'
import type { LeaderboardEntry } from '@/types/game'

interface SubmitScoreParams {
  nickname: string
  score: number
  wordCount: number
  bestWord: string
  puzzleNumber: number
}

// Submit score to leaderboard — returns percentile beaten (0-100)
export async function submitScore(params: SubmitScoreParams): Promise<number | null> {
  if (!isSupabaseEnabled || !supabase) return null

  try {
    // Insert score
    const { error: insertError } = await supabase
      .from('leaderboard')
      .insert({
        nickname: params.nickname.slice(0, 20).trim(),
        score: params.score,
        word_count: params.wordCount,
        best_word: params.bestWord,
        puzzle_number: params.puzzleNumber,
      })

    if (insertError) {
      console.warn('Failed to submit score:', insertError.message)
      return null
    }

    // Compute percentile
    const { count: totalCount } = await supabase
      .from('leaderboard')
      .select('*', { count: 'exact', head: true })
      .eq('puzzle_number', params.puzzleNumber)

    const { count: beatenCount } = await supabase
      .from('leaderboard')
      .select('*', { count: 'exact', head: true })
      .eq('puzzle_number', params.puzzleNumber)
      .lt('score', params.score)

    if (totalCount && beatenCount !== null) {
      return Math.round((beatenCount / totalCount) * 100)
    }

    return null
  } catch (e) {
    console.warn('Leaderboard error:', e)
    return null
  }
}

// Fetch today's leaderboard
export async function fetchLeaderboard(puzzleNumber: number): Promise<LeaderboardEntry[]> {
  if (!isSupabaseEnabled || !supabase) return []

  try {
    const { data, error } = await supabase
      .from('leaderboard')
      .select('id, nickname, score, word_count, best_word, puzzle_number, created_at')
      .eq('puzzle_number', puzzleNumber)
      .order('score', { ascending: false })
      .limit(20)

    if (error) {
      console.warn('Failed to fetch leaderboard:', error.message)
      return []
    }

    return (data ?? []).map(row => ({
      id: row.id as string,
      nickname: row.nickname as string,
      score: row.score as number,
      wordCount: row.word_count as number,
      bestWord: row.best_word as string,
      puzzleNumber: row.puzzle_number as number,
      createdAt: row.created_at as string,
    }))
  } catch (e) {
    console.warn('Leaderboard fetch error:', e)
    return []
  }
}
