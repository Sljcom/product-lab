export interface JournalEntry {
  id: string
  user_id: string
  content: string
  mood_rating: 1 | 2 | 3 | 4 | 5 | null
  entry_type: 'voice' | 'text'
  word_count: number
  created_at: string
}

export type NewJournalEntry = Omit<JournalEntry, 'id' | 'user_id' | 'created_at'>

export const MOOD_COLORS: Record<number, string> = {
  1: '#4B5563',
  2: '#B45309',
  3: '#6B7280',
  4: '#0891B2',
  5: '#10B981',
}

export const MOOD_LABELS: Record<number, string> = {
  1: 'Rough',
  2: 'Low',
  3: 'Okay',
  4: 'Good',
  5: 'Great',
}
