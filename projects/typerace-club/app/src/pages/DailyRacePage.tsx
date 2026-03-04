import { useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Flame, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { RaceText } from '@/features/race/RaceText'
import { RaceInput } from '@/features/race/RaceInput'
import { RaceStats } from '@/features/race/RaceStats'
import { RaceProgress } from '@/features/race/RaceProgress'
import { CountdownOverlay } from '@/features/race/CountdownOverlay'
import { RaceResult } from '@/features/race/RaceResult'
import { useDailyText } from '@/hooks/useDailyText'
import { useRaceStore } from '@/store/race.store'
import { useAuth } from '@/hooks/useAuth'
import { CATEGORY_COLORS } from '@/lib/constants'
import type { TextCategory } from '@/lib/constants'
import { formatDate } from '@/lib/utils'

export function DailyRacePage() {
  const { data: dailyText, isLoading } = useDailyText()
  const { status, text, loadText, startCountdown, startRace, finishRace, reset } = useRaceStore()
  const { profile } = useAuth()

  // Load text into race store when available
  useEffect(() => {
    if (dailyText && (!text || text.id !== dailyText.id)) {
      loadText(dailyText)
    }
  }, [dailyText, text, loadText])

  const handleStartRace = useCallback(() => {
    startCountdown()
  }, [startCountdown])

  const handleCountdownComplete = useCallback(() => {
    startRace()
  }, [startRace])

  const handleRaceComplete = useCallback(() => {
    if (!text) return
    const now = Date.now()
    const store = useRaceStore.getState()
    finishRace({
      wpm: store.wpm,
      accuracy: store.accuracy,
      durationMs: store.startTime ? now - store.startTime : 0,
      rank: 1, // Will be populated from Supabase in real implementation
      totalRacers: 1,
      raceDate: dailyText?.raceDate ?? new Date().toISOString().split('T')[0]!,
      text,
    })
  }, [text, finishRace, dailyText])

  const handleRaceAgain = useCallback(() => {
    if (dailyText) {
      reset()
      loadText(dailyText)
    }
  }, [dailyText, reset, loadText])

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-[var(--color-fog)]">
            <Calendar className="size-4" />
            <span>{formatDate(new Date())}</span>
            {dailyText && (
              <Badge color={CATEGORY_COLORS[dailyText.category as TextCategory]}>
                {dailyText.category}
              </Badge>
            )}
          </div>
          {isLoading ? (
            <Skeleton className="mt-1 h-7 w-64" />
          ) : (
            <h1 className="mt-1 font-heading text-2xl font-bold text-[var(--color-cloud)]">
              {dailyText?.title}
              {dailyText?.author && (
                <span className="ml-2 text-base font-normal text-[var(--color-fog)]">— {dailyText.author}</span>
              )}
            </h1>
          )}
        </div>
        {profile && (
          <div className="flex items-center gap-2 rounded-full border border-[var(--color-mist)] bg-[var(--color-slate-deep)] px-4 py-2">
            <Flame className="size-4 text-orange-400" />
            <span className="font-heading font-semibold text-[var(--color-cloud)]">{profile.streak}</span>
            <span className="text-sm text-[var(--color-fog)]">day streak</span>
          </div>
        )}
      </div>

      {/* Race area */}
      {status === 'finished' ? (
        <RaceResult onRaceAgain={handleRaceAgain} />
      ) : (
        <>
          {/* Stats */}
          {status === 'racing' && <RaceStats />}

          {/* Progress */}
          {(status === 'racing' || status === 'countdown') && <RaceProgress />}

          {/* Race text */}
          <div className="relative">
            {isLoading ? (
              <div className="rounded-xl border border-[var(--color-mist)] bg-[var(--color-slate-deep)] p-8 space-y-3">
                <Skeleton className="h-7 w-full" />
                <Skeleton className="h-7 w-5/6" />
                <Skeleton className="h-7 w-4/6" />
              </div>
            ) : (
              <RaceText />
            )}

            {/* Countdown overlay */}
            {status === 'countdown' && (
              <CountdownOverlay onComplete={handleCountdownComplete} />
            )}

            {/* Hidden input to capture keystrokes */}
            <RaceInput onComplete={handleRaceComplete} />
          </div>

          {/* Start button / idle state */}
          {status === 'idle' && !isLoading && (
            <div className="flex flex-col items-center gap-4 pt-4">
              <Button size="lg" onClick={handleStartRace}>
                Start Race
              </Button>
              <p className="text-sm text-[var(--color-fog)]">
                Press Start to begin typing. The race timer starts when you first type a character.
              </p>
            </div>
          )}

          {/* Click to focus when racing */}
          {status === 'racing' && (
            <p className="text-center text-sm text-[var(--color-fog)]">
              Click the text area or press any key to focus
            </p>
          )}
        </>
      )}
    </motion.div>
  )
}
