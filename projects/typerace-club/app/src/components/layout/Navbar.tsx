import { Link, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { Keyboard, Trophy, Users, User, Zap } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { useAuth } from '@/hooks/useAuth'

const navLinks = [
  { to: '/race/daily', label: 'Daily Race', icon: Zap },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/clubs', label: 'Clubs', icon: Users },
  { to: '/race/multiplayer', label: 'Multiplayer', icon: Keyboard },
]

export function Navbar() {
  const { pathname } = useLocation()
  const { user, profile } = useAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-mist)] bg-[var(--color-ink)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link to="/" className="text-xl">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={clsx(
                'flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150',
                pathname === to || pathname.startsWith(to)
                  ? 'bg-[var(--color-slate)] text-[var(--color-cloud)]'
                  : 'text-[var(--color-fog)] hover:bg-[var(--color-slate)] hover:text-[var(--color-cloud)]'
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-2">
          {user && profile ? (
            <Link
              to="/profile"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--color-fog)] hover:bg-[var(--color-slate)] hover:text-[var(--color-cloud)] transition-colors"
            >
              <div className="flex size-7 items-center justify-center rounded-full bg-[var(--color-race-gold)] text-xs font-bold text-[var(--color-ink)] font-heading">
                {profile.username.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:block">{profile.username}</span>
            </Link>
          ) : (
            <>
              <Link
                to="/signin"
                className="px-3 py-2 text-sm text-[var(--color-fog)] hover:text-[var(--color-cloud)] transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-[var(--color-race-gold)] px-4 py-2 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-race-gold-bright)] transition-colors font-heading"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-[var(--color-mist)] bg-[var(--color-ink)] md:hidden">
        {navLinks.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className={clsx(
              'flex flex-1 flex-col items-center gap-1 py-3 text-xs transition-colors',
              pathname === to || pathname.startsWith(to)
                ? 'text-[var(--color-race-gold)]'
                : 'text-[var(--color-fog)]'
            )}
          >
            <Icon className="size-5" />
            {label.split(' ')[0]}
          </Link>
        ))}
        <Link
          to={user ? '/profile' : '/signin'}
          className={clsx(
            'flex flex-1 flex-col items-center gap-1 py-3 text-xs transition-colors',
            pathname === '/profile' ? 'text-[var(--color-race-gold)]' : 'text-[var(--color-fog)]'
          )}
        >
          <User className="size-5" />
          {user ? 'Profile' : 'Sign in'}
        </Link>
      </nav>
    </header>
  )
}
