export const LOBBY_MAX_PLAYERS = 8
export const LOBBY_COUNTDOWN_SECONDS = 30
export const RACE_BOT_NAMES = ['SwiftKeys', 'TypoNinja', 'KeyMaster', 'SpeedRunner', 'QuickType']
export const BOT_WPM_RANGE = { min: 55, max: 105 }
export const DAILY_LEADERBOARD_PAGE_SIZE = 50
export const PROGRESS_BROADCAST_INTERVAL_MS = 500
export const TEXT_MIN_LENGTH = 150
export const TEXT_MAX_LENGTH = 350
export const FREE_TIER_MAX_CLUBS = 1

export const TEXT_CATEGORIES = {
  literature: 'Literature',
  movie: 'Movie Quotes',
  philosophy: 'Philosophy',
  general: 'General',
  dev: 'Dev Mode',
} as const

export type TextCategory = keyof typeof TEXT_CATEGORIES

export const CATEGORY_COLORS: Record<TextCategory, string> = {
  literature: 'var(--color-cat-lit)',
  movie: 'var(--color-cat-movie)',
  philosophy: 'var(--color-cat-phil)',
  general: 'var(--color-cat-general)',
  dev: 'var(--color-cat-dev)',
}

// Demo texts for development (used when Supabase isn't connected)
export const DEMO_TEXTS = [
  {
    id: 'demo-1',
    date: new Date().toISOString().split('T')[0] as string,
    title: 'On Passion and Work',
    author: 'Steve Jobs' as string | null,
    category: 'philosophy' as TextCategory,
    content: 'The only way to do great work is to love what you do. If you haven\'t found it yet, keep looking. Don\'t settle. As with all matters of the heart, you\'ll know when you find it.',
  },
  {
    id: 'demo-2',
    date: new Date().toISOString().split('T')[0] as string,
    title: 'The Raven',
    author: 'Edgar Allan Poe' as string | null,
    category: 'literature' as TextCategory,
    content: 'Once upon a midnight dreary, while I pondered, weak and weary, over many a quaint and curious volume of forgotten lore. While I nodded, nearly napping, suddenly there came a tapping, as of some one gently rapping, rapping at my chamber door.',
  },
]
