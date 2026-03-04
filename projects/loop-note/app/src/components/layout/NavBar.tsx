import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BookOpen, BarChart2, Settings, Sparkles, LogOut } from 'lucide-react'
import { LoopNoteLogo } from '@/components/illustrations/LoopNoteLogo'
import { useAuthStore } from '@/stores/useAuthStore'
import { supabase, DEMO_MODE } from '@/lib/supabase'

interface NavItem {
  to: string
  label: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  { to: '/journal', label: 'Journal', icon: <BookOpen size={18} strokeWidth={1.5} /> },
  { to: '/insights', label: 'Insights', icon: <BarChart2 size={18} strokeWidth={1.5} /> },
  { to: '/settings', label: 'Settings', icon: <Settings size={18} strokeWidth={1.5} /> },
]

export function NavBar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isPro } = useAuthStore()

  async function handleSignOut() {
    if (!DEMO_MODE) {
      await supabase.auth.signOut()
    }
    void navigate('/')
  }

  return (
    <>
      {/* Desktop sidebar */}
      <nav className="hidden lg:flex flex-col fixed left-0 top-0 bottom-0 w-56 bg-twilight border-r border-mist z-40 py-6 px-4">
        <div className="mb-8 px-2">
          <Link to="/">
            <LoopNoteLogo size={28} withText />
          </Link>
        </div>

        <ul className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={[
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors',
                    isActive
                      ? 'bg-violet text-white font-medium'
                      : 'text-pewter hover:text-cream hover:bg-haze',
                  ].join(' ')}
                >
                  {item.icon}
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {!isPro && (
          <Link
            to="/upgrade"
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-lavender hover:bg-haze transition-colors mb-2"
          >
            <Sparkles size={18} strokeWidth={1.5} />
            Upgrade to Pro
          </Link>
        )}

        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-pewter hover:text-cream hover:bg-haze transition-colors w-full text-left"
        >
          <LogOut size={18} strokeWidth={1.5} />
          Sign out
        </button>
      </nav>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-twilight border-t border-mist z-40 flex items-center justify-around px-2 pb-safe-bottom">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to
          return (
            <Link
              key={item.to}
              to={item.to}
              className={[
                'flex flex-col items-center gap-1 px-4 py-3 text-xs transition-colors',
                isActive ? 'text-violet' : 'text-pewter',
              ].join(' ')}
            >
              {item.icon}
              {item.label}
            </Link>
          )
        })}
        <Link
          to="/upgrade"
          className={[
            'flex flex-col items-center gap-1 px-4 py-3 text-xs transition-colors',
            location.pathname === '/upgrade' ? 'text-lavender' : 'text-pewter',
          ].join(' ')}
        >
          <Sparkles size={18} strokeWidth={1.5} />
          Pro
        </Link>
      </nav>
    </>
  )
}
