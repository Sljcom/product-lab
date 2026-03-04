import { motion } from 'framer-motion'
import { Zap, Target, Flame, Trophy, Calendar } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAuth } from '@/hooks/useAuth'
import { Link, Navigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { formatDate } from '@/lib/utils'

function StatBox({ icon: Icon, value, label, color = 'var(--color-race-gold)' }: {
  icon: typeof Zap
  value: string | number
  label: string
  color?: string
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-[var(--color-mist)] bg-[var(--color-slate-deep)] p-4 text-center">
      <Icon className="mb-2 size-5" style={{ color }} />
      <span className="font-heading text-2xl font-bold text-[var(--color-cloud)]">{value}</span>
      <span className="text-xs text-[var(--color-fog)]">{label}</span>
    </div>
  )
}

export function ProfilePage() {
  const { user, profile, isLoading } = useAuth()

  if (!isLoading && !user) {
    return <Navigate to="/signin" replace />
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24" />)}
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <Card className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-full bg-[var(--color-race-gold)] font-heading text-2xl font-bold text-[var(--color-ink)]">
            {profile?.username.charAt(0).toUpperCase() ?? user?.email?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="font-heading text-2xl font-bold text-[var(--color-cloud)]">{profile?.username}</h1>
            <p className="text-sm text-[var(--color-fog)]">Member since {profile ? formatDate(profile.createdAt) : '—'}</p>
          </div>
        </div>
        <button
          onClick={() => { void handleSignOut() }}
          className="text-sm text-[var(--color-fog)] hover:text-[var(--color-ember)] transition-colors"
        >
          Sign out
        </button>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatBox icon={Zap} value={profile?.wpmBest ?? 0} label="Best WPM" color="var(--color-race-gold)" />
        <StatBox icon={Target} value={`${profile?.wpmAvg ?? 0}`} label="Avg WPM" color="var(--color-mint)" />
        <StatBox icon={Flame} value={profile?.streak ?? 0} label="Day streak" color="orange" />
        <StatBox icon={Trophy} value={profile?.racesCount ?? 0} label="Total races" color="var(--color-violet)" />
      </div>

      {/* Recent races placeholder */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-lg font-semibold text-[var(--color-cloud)]">Recent races</h2>
          <Calendar className="size-4 text-[var(--color-fog)]" />
        </div>
        <p className="text-center py-8 text-[var(--color-fog)] text-sm">
          Complete your first race to see your history here.
        </p>
        <div className="text-center">
          <Link to="/race/daily">
            <Button>Race today&apos;s text</Button>
          </Link>
        </div>
      </Card>

      {/* Pro upsell */}
      {profile && !profile.isPro && (
        <Card className="border-[var(--color-race-gold)]/30 bg-[var(--color-slate-deep)]">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="font-heading font-semibold text-[var(--color-cloud)]">Upgrade to Pro</h2>
              <p className="mt-1 text-sm text-[var(--color-fog)]">WPM trend charts, custom themes, Dev Mode, unlimited clubs — $4/month</p>
            </div>
            <Button size="sm">Upgrade</Button>
          </div>
        </Card>
      )}
    </motion.div>
  )
}
