import { Zap, Target, Clock } from 'lucide-react'
import { useRaceStore } from '@/store/race.store'

export function RaceStats() {
  const { wpm, accuracy, startTime, status } = useRaceStore()

  const elapsed = startTime && status === 'racing' ? Math.floor((Date.now() - startTime) / 1000) : 0
  const minutes = Math.floor(elapsed / 60)
  const seconds = elapsed % 60
  const timeStr = `${minutes}:${String(seconds).padStart(2, '0')}`

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="flex flex-col items-center rounded-xl border border-[var(--color-mist)] bg-[var(--color-slate-deep)] p-4">
        <Zap className="mb-1 size-4 text-[var(--color-race-gold)]" />
        <span className="font-heading text-3xl font-bold text-[var(--color-cloud)]">{wpm}</span>
        <span className="text-xs text-[var(--color-fog)]">WPM</span>
      </div>
      <div className="flex flex-col items-center rounded-xl border border-[var(--color-mist)] bg-[var(--color-slate-deep)] p-4">
        <Target className="mb-1 size-4 text-[var(--color-mint)]" />
        <span className="font-heading text-3xl font-bold text-[var(--color-cloud)]">{accuracy}</span>
        <span className="text-xs text-[var(--color-fog)]">Accuracy %</span>
      </div>
      <div className="flex flex-col items-center rounded-xl border border-[var(--color-mist)] bg-[var(--color-slate-deep)] p-4">
        <Clock className="mb-1 size-4 text-[var(--color-violet)]" />
        <span className="font-heading text-3xl font-bold text-[var(--color-cloud)]">{timeStr}</span>
        <span className="text-xs text-[var(--color-fog)]">Time</span>
      </div>
    </div>
  )
}
