import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Users, Trophy, ArrowRight, Keyboard } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { useDailyText } from '@/hooks/useDailyText'
import { CATEGORY_COLORS } from '@/lib/constants'
import type { TextCategory } from '@/lib/constants'

function FeatureCard({ icon: Icon, title, description }: { icon: typeof Zap; title: string; description: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-slate)]">
        <Icon className="size-5 text-[var(--color-race-gold)]" />
      </div>
      <div>
        <h3 className="font-heading font-semibold text-[var(--color-cloud)]">{title}</h3>
        <p className="mt-1 text-sm text-[var(--color-fog)]">{description}</p>
      </div>
    </div>
  )
}

export function HomePage() {
  const { data: dailyText, isLoading } = useDailyText()

  return (
    <div className="space-y-16">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="pt-8 text-center"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-mist)] bg-[var(--color-slate-deep)] px-4 py-1.5 text-sm text-[var(--color-fog)]">
          <span className="size-2 animate-pulse rounded-full bg-[var(--color-mint)]" />
          New daily text available now
        </div>

        <h1 className="mx-auto max-w-3xl font-heading text-5xl font-bold leading-tight text-[var(--color-cloud)] md:text-6xl">
          Race strangers. Beat your{' '}
          <span className="text-[var(--color-race-gold)]">friends.</span>
          <br />Type something new today.
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-[var(--color-fog)]">
          A fresh themed text every day. Real-time multiplayer races. Club leaderboards.
          The typing game designed for people who actually care about their WPM.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link to="/race/daily">
            <Button size="lg">
              <Zap className="size-5" />
              Start today&apos;s race
              <ArrowRight className="size-5" />
            </Button>
          </Link>
          <Link to="/race/multiplayer">
            <Button size="lg" variant="secondary">
              <Keyboard className="size-5" />
              Multiplayer
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* Today's Text Preview */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="mx-auto max-w-2xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-fog)]">Today&apos;s Race</p>
              {isLoading ? (
                <Skeleton className="mt-1 h-5 w-48" />
              ) : (
                <h2 className="mt-1 font-heading text-lg font-semibold text-[var(--color-cloud)]">
                  {dailyText?.title}
                  {dailyText?.author && (
                    <span className="ml-2 text-sm font-normal text-[var(--color-fog)]">by {dailyText.author}</span>
                  )}
                </h2>
              )}
            </div>
            {dailyText && (
              <Badge color={CATEGORY_COLORS[dailyText.category as TextCategory]}>
                {dailyText.category}
              </Badge>
            )}
          </div>

          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="h-5 w-3/5" />
            </div>
          ) : (
            <p
              className="font-race text-[var(--color-fog)] leading-8"
              style={{ fontFamily: 'var(--font-race)' }}
            >
              {dailyText?.text.slice(0, 120)}
              <span className="text-[var(--color-mist)]">...</span>
            </p>
          )}

          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-[var(--color-fog)]">~{dailyText?.text?.length ?? 0} characters</span>
            <Link to="/race/daily">
              <Button>
                Race now
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </motion.section>

      {/* Features */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="mb-8 text-center font-heading text-3xl font-bold text-[var(--color-cloud)]">
          The typing game you&apos;ve been missing
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={Zap}
            title="Daily themed text"
            description="A new curated passage every day — literature, film, philosophy, code. Everyone races the same text and shares their score."
          />
          <FeatureCard
            icon={Users}
            title="Club leaderboards"
            description="Create or join a club for your team, Discord server, or keyboard community. Weekly rankings reset every Monday."
          />
          <FeatureCard
            icon={Trophy}
            title="Real-time racing"
            description="Race up to 8 opponents live. See everyone's progress bars update in real-time. Bots fill empty slots so you're never alone."
          />
          <FeatureCard
            icon={Keyboard}
            title="Beautiful design"
            description="No more 2009-era interfaces. TypeRace.club is designed for the mechanical keyboard era — minimal, focused, precise."
          />
          <FeatureCard
            icon={ArrowRight}
            title="Shareable results"
            description="Your daily result generates a share card instantly. Post to Twitter, Slack, or Discord and challenge your friends."
          />
          <FeatureCard
            icon={Zap}
            title="Streak tracking"
            description="Build your typing habit with daily streaks. See your WPM improve over time with detailed analytics (Pro)."
          />
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="rounded-2xl border border-[var(--color-race-gold)]/30 bg-[var(--color-slate-deep)] p-12 text-center"
      >
        <h2 className="font-heading text-3xl font-bold text-[var(--color-cloud)]">
          Ready to race?
        </h2>
        <p className="mt-3 text-[var(--color-fog)]">No sign-up required to try today&apos;s race.</p>
        <div className="mt-6">
          <Link to="/race/daily">
            <Button size="lg">
              <Zap className="size-5" />
              Start for free
            </Button>
          </Link>
        </div>
      </motion.section>
    </div>
  )
}
