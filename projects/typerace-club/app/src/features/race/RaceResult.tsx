import { Share2, RotateCcw, Trophy } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useRaceStore } from '@/store/race.store'
import { formatAccuracy, formatDuration, ordinalSuffix } from '@/lib/utils'
import { CATEGORY_COLORS } from '@/lib/constants'
import type { TextCategory } from '@/lib/constants'

interface RaceResultProps {
  onRaceAgain: () => void
}

export function RaceResult({ onRaceAgain }: RaceResultProps) {
  const { result, wpm, accuracy, startTime, endTime, text } = useRaceStore()

  const duration = startTime && endTime ? endTime - startTime : 0

  const handleShare = () => {
    const textToShare = `I typed "${text?.title}" at ${wpm} WPM on TypeRace.club!`
    if (navigator.share) {
      void navigator.share({ text: textToShare, url: 'https://typerace.club' })
    } else {
      void navigator.clipboard.writeText(`${textToShare} — https://typerace.club`)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="space-y-6"
    >
      {/* Main result card */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--color-mist)] bg-[var(--color-slate-deep)] p-8 text-center">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0 opacity-5">
          <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <path d="M0 100 Q100 20 200 100 Q300 180 400 100" stroke="var(--color-race-gold)" strokeWidth="2" fill="none"/>
            <path d="M0 120 Q100 40 200 120 Q300 200 400 120" stroke="var(--color-race-gold)" strokeWidth="1" fill="none"/>
            <path d="M0 80 Q100 0 200 80 Q300 160 400 80" stroke="var(--color-race-gold)" strokeWidth="1" fill="none"/>
          </svg>
        </div>

        <div className="relative space-y-4">
          {result && (
            <div className="flex items-center justify-center gap-2 text-sm text-[var(--color-fog)]">
              <Trophy className="size-4 text-[var(--color-race-gold)]" />
              <span>{ordinalSuffix(result.rank)} of {result.totalRacers} today</span>
            </div>
          )}

          <div>
            <span className="font-heading text-7xl font-bold text-[var(--color-race-gold)]">{wpm}</span>
            <span className="ml-2 font-heading text-2xl text-[var(--color-fog)]">WPM</span>
          </div>

          <div className="flex items-center justify-center gap-4 text-sm">
            <span className="text-[var(--color-cloud)]">{formatAccuracy(accuracy)}</span>
            <span className="text-[var(--color-mist)]">·</span>
            <span className="text-[var(--color-fog)]">{formatDuration(duration)}</span>
          </div>

          {text && (
            <div className="flex items-center justify-center gap-2">
              <span className="text-sm text-[var(--color-fog)]">{text.title}</span>
              {text.author && (
                <>
                  <span className="text-[var(--color-mist)]">by</span>
                  <span className="text-sm text-[var(--color-fog)]">{text.author}</span>
                </>
              )}
              <Badge color={CATEGORY_COLORS[text.category as TextCategory]}>
                {text.category}
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button variant="secondary" onClick={handleShare}>
          <Share2 className="size-4" />
          Share result
        </Button>
        <Button onClick={onRaceAgain}>
          <RotateCcw className="size-4" />
          Race again
        </Button>
      </div>
    </motion.div>
  )
}
