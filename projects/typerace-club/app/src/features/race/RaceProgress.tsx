import { useRaceStore } from '@/store/race.store'

export function RaceProgress() {
  const { text, currentIndex } = useRaceStore()

  if (!text) return null

  const progress = Math.min(100, Math.round((currentIndex / text.text.length) * 100))

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs text-[var(--color-fog)]">
        <span>{currentIndex} / {text.text.length} chars</span>
        <span>{progress}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-mist)]">
        <div
          className="h-full rounded-full transition-all duration-150 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--color-race-gold), var(--color-race-gold-bright))',
          }}
        />
      </div>
    </div>
  )
}
