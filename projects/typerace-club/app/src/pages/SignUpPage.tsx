import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/Logo'
import { supabase } from '@/lib/supabase'

export function SignUpPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username } },
      })
      if (authError) throw authError
      if (data.user) {
        // Create profile
        // Supabase schema not typed yet — cast is safe here, profile is created from auth signup
        const profileRow = { id: data.user.id, username } as Record<string, unknown>
        await supabase.from('profiles').insert(profileRow as never)
      }
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign up failed')
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex min-h-[80vh] items-center justify-center"
    >
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-block mb-6 text-2xl">
            <Logo />
          </Link>
          <h1 className="font-heading text-2xl font-bold text-[var(--color-cloud)]">Create your account</h1>
          <p className="mt-1 text-sm text-[var(--color-fog)]">Free forever. No credit card required.</p>
        </div>

        {error && (
          <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">{error}</p>
        )}

        <form onSubmit={(e) => { void handleSubmit(e) }} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm text-[var(--color-fog)]">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--color-fog)]" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                minLength={3}
                maxLength={20}
                pattern="[a-zA-Z0-9_]+"
                placeholder="swiftkeys_99"
                className="w-full rounded-lg border border-[var(--color-mist)] bg-[var(--color-slate-deep)] py-2.5 pl-10 pr-4 text-[var(--color-cloud)] placeholder-[var(--color-fog)] outline-none transition-colors focus:border-[var(--color-race-gold)]"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-[var(--color-fog)]">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--color-fog)]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-[var(--color-mist)] bg-[var(--color-slate-deep)] py-2.5 pl-10 pr-4 text-[var(--color-cloud)] placeholder-[var(--color-fog)] outline-none transition-colors focus:border-[var(--color-race-gold)]"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-[var(--color-fog)]">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--color-fog)]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                placeholder="••••••••"
                className="w-full rounded-lg border border-[var(--color-mist)] bg-[var(--color-slate-deep)] py-2.5 pl-10 pr-4 text-[var(--color-cloud)] placeholder-[var(--color-fog)] outline-none transition-colors focus:border-[var(--color-race-gold)]"
              />
            </div>
          </div>
          <Button type="submit" className="w-full" isLoading={isLoading}>Create account</Button>
        </form>

        <div className="relative text-center text-sm text-[var(--color-mist)]">
          <span className="absolute inset-x-0 top-1/2 h-px bg-[var(--color-mist)]" />
          <span className="relative bg-[var(--color-ink)] px-3 text-[var(--color-fog)]">or</span>
        </div>

        <button
          onClick={() => { void handleGoogle() }}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-[var(--color-mist)] bg-[var(--color-slate-deep)] py-2.5 text-sm text-[var(--color-cloud)] transition-colors hover:border-[var(--color-fog)]"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <p className="text-center text-sm text-[var(--color-fog)]">
          Already have an account?{' '}
          <Link to="/signin" className="text-[var(--color-race-gold)] hover:underline">Sign in</Link>
        </p>
        <p className="text-center text-xs text-[var(--color-mist)]">
          By signing up, you agree to our{' '}
          <Link to="/privacy" className="hover:text-[var(--color-fog)]">Privacy Policy</Link>.
        </p>
      </div>
    </motion.div>
  )
}
