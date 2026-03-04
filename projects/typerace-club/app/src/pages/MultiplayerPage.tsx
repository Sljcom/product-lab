import { motion } from 'framer-motion'
import { Keyboard, Users } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useAuth } from '@/hooks/useAuth'
import { Link } from 'react-router-dom'

export function MultiplayerPage() {
  const { user } = useAuth()

  if (!user) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[60vh] items-center justify-center"
      >
        <div className="max-w-sm text-center space-y-4">
          <Keyboard className="mx-auto size-12 text-[var(--color-mist)]" />
          <h1 className="font-heading text-2xl font-bold text-[var(--color-cloud)]">Multiplayer Racing</h1>
          <p className="text-[var(--color-fog)]">Sign in to race against other players in real-time.</p>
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
      <div>
        <h1 className="font-heading text-3xl font-bold text-[var(--color-cloud)]">Multiplayer</h1>
        <p className="mt-1 text-[var(--color-fog)]">Race up to 8 players in real-time. Bots fill empty slots.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[var(--color-slate)]">
              <Users className="size-5 text-[var(--color-race-gold)]" />
            </div>
            <div>
              <h2 className="font-heading font-semibold text-[var(--color-cloud)]">Public Match</h2>
              <p className="text-xs text-[var(--color-fog)]">Race with strangers</p>
            </div>
          </div>
          <p className="text-sm text-[var(--color-fog)]">Join a public lobby and race against whoever shows up. The race starts when 8 players join or after 30 seconds.</p>
          <Button className="w-full">
            <Users className="size-4" />
            Find a match
          </Button>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[var(--color-slate)]">
              <Keyboard className="size-5 text-[var(--color-violet)]" />
            </div>
            <div>
              <h2 className="font-heading font-semibold text-[var(--color-cloud)]">Private Lobby</h2>
              <p className="text-xs text-[var(--color-fog)]">Invite your friends</p>
            </div>
          </div>
          <p className="text-sm text-[var(--color-fog)]">Create a private lobby and share the link. Up to 8 players can join. Perfect for racing with your team or club.</p>
          <Button variant="secondary" className="w-full">
            <Keyboard className="size-4" />
            Create private lobby
          </Button>
        </Card>
      </div>

      <div className="rounded-xl border border-[var(--color-mist)] bg-[var(--color-slate-deep)] p-4 text-sm text-[var(--color-fog)]">
        <p>
          <strong className="text-[var(--color-cloud)]">Real-time multiplayer</strong> is coming to a full production deployment with Supabase Realtime.
          In this MVP preview, the race engine and UI are fully functional — connect Supabase credentials in <code className="text-xs">.env</code> to enable live racing.
        </p>
      </div>
    </motion.div>
  )
}
