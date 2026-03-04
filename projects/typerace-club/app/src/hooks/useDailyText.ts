import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { todayUTC } from '@/lib/utils'
import type { RaceText } from '@/types/race.types'

// Fallback texts for when Supabase isn't connected
const FALLBACK_TEXTS: RaceText[] = [
  {
    id: 'fallback-1',
    text: 'The only way to do great work is to love what you do. If you haven\'t found it yet, keep looking. Don\'t settle. As with all matters of the heart, you\'ll know when you find it.',
    title: 'On Passion and Work',
    author: 'Steve Jobs',
    category: 'philosophy',
    raceDate: todayUTC(),
  },
  {
    id: 'fallback-2',
    text: 'In the beginning was the Word, and the Word was with God, and the Word was God. The same was in the beginning with God. All things were made by him; and without him was not any thing made that was made.',
    title: 'The Gospel of John',
    author: 'John the Apostle',
    category: 'literature',
    raceDate: todayUTC(),
  },
]

export function useDailyText() {
  return useQuery({
    queryKey: ['daily-text', todayUTC()],
    queryFn: async (): Promise<RaceText> => {
      const today = todayUTC()
      const { data, error } = await supabase
        .from('daily_texts')
        .select('*')
        .eq('race_date', today)
        .single()

      if (error || !data) {
        // Return a fallback text based on day of week
        const dayIndex = new Date().getDay() % FALLBACK_TEXTS.length
        return FALLBACK_TEXTS[dayIndex] ?? FALLBACK_TEXTS[0]!
      }

      const row = data as { id: string; text: string; title: string; author: string | null; category: string; race_date: string }
      return {
        id: row.id,
        text: row.text,
        title: row.title,
        author: row.author,
        category: row.category,
        raceDate: row.race_date,
      }
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  })
}
