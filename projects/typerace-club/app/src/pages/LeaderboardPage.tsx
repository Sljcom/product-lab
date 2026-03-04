import { motion } from 'framer-motion'
import { Trophy, Zap, Target } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { LeaderboardRowSkeleton } from '@/components/ui/Skeleton'
import { useDailyLeaderboard } from '@/hooks/useDailyLeaderboard'
import { formatAccuracy } from '@/lib/utils'
import clsx from 'clsx'

export function LeaderboardPage() {
  const { data: entries, isLoading } = useDailyLeaderboard(50)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="font-heading text-3xl font-bold text-[var(--color-cloud)]">
          Daily Leaderboard
        </h1>
        <p className="mt-1 text-[var(--color-fog)]">
          Today&apos;s top racers — resets at midnight UTC
        </p>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="flex items-center gap-4 border-b border-[var(--color-mist)] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[var(--color-fog)]">
          <span className="w-10">Rank</span>
          <span className="flex-1">Racer</span>
          <div className="flex gap-6">
            <span className="flex items-center gap-1"><Zap className="size-3" /> WPM</span>
            <span className="flex items-center gap-1 w-16 text-right"><Target className="size-3" /> Acc</span>
          </div>
        </div>

        {isLoading ? (
          <div className="divide-y divide-[var(--color-mist)]">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="px-6 py-1">
                <LeaderboardRowSkeleton />
              </div>
            ))}
          </div>
        ) : entries && entries.length > 0 ? (
          <div className="divide-y divide-[var(--color-mist)]">
            {entries.map((entry, index) => (
              <div
                key={entry.userId}
                className={clsx(
                  'flex items-center gap-4 px-6 py-3 transition-colors hover:bg-[var(--color-slate)]',
                  index < 3 && 'bg-[var(--color-slate-deep)]/50'
                )}
              >
                {/* Rank */}
                <div className="w-10">
                  {index === 0 ? (
                    <Trophy className="size-5 text-[var(--color-race-gold)]" />
                  ) : index === 1 ? (
                    <span className="font-heading font-bold text-[var(--color-fog)]">2</span>
                  ) : index === 2 ? (
                    <span className="font-heading font-bold text-amber-600">3</span>
                  ) : (
                    <span className="font-heading text-sm text-[var(--color-fog)]">{entry.rank}</span>
                  )}
                </div>

                {/* Username */}
                <div className="flex flex-1 items-center gap-2">
                  <div className="flex size-7 items-center justify-center rounded-full bg-[var(--color-mist)] font-heading text-xs font-bold text-[var(--color-cloud)]">
                    {entry.username.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium text-[var(--color-cloud)]">{entry.username}</span>
                </div>

                {/* Stats */}
                <div className="flex gap-6 text-right">
                  <span className="w-16 font-heading font-bold text-[var(--color-race-gold)]">{entry.wpm}</span>
                  <span className="w-16 text-sm text-[var(--color-fog)]">{formatAccuracy(entry.accuracy)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <Trophy className="mx-auto mb-3 size-10 text-[var(--color-mist)]" />
            <p className="text-[var(--color-fog)]">No races yet today.</p>
            <p className="mt-1 text-sm text-[var(--color-fog)]">Be the first to race!</p>
          </div>
        )}
      </Card>

      {entries && entries.length > 0 && (
        <p className="text-center text-xs text-[var(--color-mist)]">
          Showing top {entries.length} racers. Complete today&apos;s race to appear here.
        </p>
      )}
    </motion.div>
  )
}
