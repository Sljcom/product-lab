import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Plus, Hash } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { EmptyClub } from '@/components/illustrations/EmptyClub'
import { useAuth } from '@/hooks/useAuth'
import { Link } from 'react-router-dom'

export function ClubHubPage() {
  const { user } = useAuth()
  const [joinCode, setJoinCode] = useState('')

  if (!user) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[60vh] items-center justify-center"
      >
        <div className="max-w-sm text-center space-y-4">
          <Users className="mx-auto size-12 text-[var(--color-mist)]" />
          <h1 className="font-heading text-2xl font-bold text-[var(--color-cloud)]">Clubs</h1>
          <p className="text-[var(--color-fog)]">Sign in to create or join a club and compete with friends.</p>
          <div className="flex justify-center gap-3">
            <Link to="/signin"><Button variant="secondary">Sign in</Button></Link>
            <Link to="/signup"><Button>Sign up free</Button></Link>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-[var(--color-cloud)]">Clubs</h1>
          <p className="mt-1 text-[var(--color-fog)]">Compete with your team, Discord server, or keyboard community.</p>
        </div>
        <Button>
          <Plus className="size-4" />
          Create club
        </Button>
      </div>

      {/* My clubs — empty state */}
      <div>
        <h2 className="mb-4 font-heading text-lg font-semibold text-[var(--color-cloud)]">Your clubs</h2>
        <Card className="flex flex-col items-center py-12 text-center">
          <EmptyClub />
          <h3 className="mt-6 font-heading text-lg font-semibold text-[var(--color-cloud)]">No clubs yet</h3>
          <p className="mt-2 max-w-xs text-sm text-[var(--color-fog)]">
            Create a club for your team or Discord server, or join one with an invite code.
          </p>
          <div className="mt-6 flex gap-3">
            <Button>
              <Plus className="size-4" />
              Create a club
            </Button>
          </div>
        </Card>
      </div>

      {/* Join with code */}
      <Card>
        <h2 className="mb-4 font-heading text-lg font-semibold text-[var(--color-cloud)]">Join with invite code</h2>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Hash className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--color-fog)]" />
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="ENTER CODE"
              maxLength={6}
              className="w-full rounded-lg border border-[var(--color-mist)] bg-[var(--color-slate-deep)] py-2.5 pl-10 pr-4 font-mono text-[var(--color-cloud)] uppercase placeholder-[var(--color-fog)] outline-none transition-colors focus:border-[var(--color-race-gold)]"
            />
          </div>
          <Button variant="secondary" disabled={joinCode.length < 4}>
            Join club
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
