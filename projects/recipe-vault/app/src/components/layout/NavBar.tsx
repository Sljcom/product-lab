import { NavLink, Link } from 'react-router-dom';
import { Settings } from 'lucide-react';
import clsx from 'clsx';
import { RecipeVaultLogo } from '@/components/icons/RecipeVaultLogo';
import { useAuthStore } from '@/store/authStore';

const NAV_LINKS = [
  { to: '/recipes', label: 'Recipes' },
  { to: '/planner', label: 'Meal Plan' },
  { to: '/grocery', label: 'Grocery List' },
] as const;

export function NavBar() {
  const user = useAuthStore((s) => s.user);

  return (
    <header className="hidden md:block sticky top-0 z-40 bg-brand-elevated/95 backdrop-blur-sm border-b border-brand-border">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <RecipeVaultLogo className="h-8" showText />
        </Link>

        <div className="flex items-center gap-1">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                clsx(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors no-underline',
                  isActive
                    ? 'bg-brand-accent-light text-brand-accent'
                    : 'text-brand-text-secondary hover:text-brand-text hover:bg-brand-surface',
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/settings"
            className="p-2 rounded-lg text-brand-text-secondary hover:text-brand-text hover:bg-brand-surface transition-colors no-underline"
            aria-label="Settings"
          >
            <Settings className="w-5 h-5" />
          </Link>
          {user ? (
            <span className="text-sm text-brand-text-secondary">{user.email}</span>
          ) : (
            <Link
              to="/auth/login"
              className="text-sm font-medium text-brand-accent hover:text-brand-accent-hover no-underline"
            >
              Sign In
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
