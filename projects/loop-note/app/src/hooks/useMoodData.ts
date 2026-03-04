import { useMemo } from 'react'
import type { JournalEntry } from '@/types/entry'

export interface DayMood {
  date: string // YYYY-MM-DD
  mood: number | null
  entryCount: number
}

export interface MoodStats {
  totalEntries: number
  averageMood: number | null
  streakCount: number
  longestStreak: number
  weeklyAverage: number | null
}

function toDateStr(date: Date): string {
  return date.toISOString().split('T')[0] ?? ''
}

export function useMoodData(entries: JournalEntry[]) {
  const calendarData = useMemo((): DayMood[] => {
    // Build 30 days of mood data
    const days: DayMood[] = []
    const today = new Date()

    for (let i = 29; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const dateStr = toDateStr(d)

      const dayEntries = entries.filter((e) => e.created_at.startsWith(dateStr))
      const moods = dayEntries
        .map((e) => e.mood_rating)
        .filter((m): m is NonNullable<typeof m> => m !== null)
      const avgMood = moods.length > 0 ? Math.round(moods.reduce((a, b) => a + b, 0) / moods.length) : null

      days.push({ date: dateStr, mood: avgMood, entryCount: dayEntries.length })
    }

    return days
  }, [entries])

  const stats = useMemo((): MoodStats => {
    const moodEntries = entries.filter((e) => e.mood_rating !== null)
    const allMoods = moodEntries.map((e) => e.mood_rating as number)
    const avg = allMoods.length > 0 ? allMoods.reduce((a, b) => a + b, 0) / allMoods.length : null

    // Weekly average (last 7 days)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    const weeklyMoods = moodEntries
      .filter((e) => new Date(e.created_at) >= sevenDaysAgo)
      .map((e) => e.mood_rating as number)
    const weeklyAvg = weeklyMoods.length > 0
      ? weeklyMoods.reduce((a, b) => a + b, 0) / weeklyMoods.length
      : null

    // Streak calculation
    let streak = 0
    let longest = 0
    let current = 0
    const today = new Date()

    for (let i = 0; i < 365; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const dateStr = toDateStr(d)
      const hasEntry = entries.some((e) => e.created_at.startsWith(dateStr))

      if (hasEntry) {
        current++
        if (i === 0 || i === 1) streak = current
      } else {
        if (current > longest) longest = current
        current = 0
        if (i === 0) streak = 0
      }
    }
    if (current > longest) longest = current

    return {
      totalEntries: entries.length,
      averageMood: avg !== null ? Math.round(avg * 10) / 10 : null,
      streakCount: streak,
      longestStreak: longest,
      weeklyAverage: weeklyAvg !== null ? Math.round(weeklyAvg * 10) / 10 : null,
    }
  }, [entries])

  const chartData = useMemo(() => {
    // Last 30 days for line chart
    return calendarData
      .filter((d) => d.mood !== null)
      .map((d) => ({
        date: d.date,
        mood: d.mood as number,
      }))
  }, [calendarData])

  return { calendarData, stats, chartData }
}
