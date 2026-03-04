import { NavLink } from 'react-router-dom';
import { ChefHat, Calendar, ShoppingCart, Settings } from 'lucide-react';
import clsx from 'clsx';

const TABS = [
  { to: '/recipes', label: 'Recipes', icon: ChefHat },
  { to: '/planner', label: 'Plan', icon: Calendar },
  { to: '/grocery', label: 'Shop', icon: ShoppingCart },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const;

export function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-brand-surface border-t border-brand-border">
      <div className="flex justify-around items-center h-16 px-2">
        {TABS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center justify-center gap-0.5 w-16 h-12 rounded-lg transition-colors no-underline',
                isActive
                  ? 'text-brand-accent'
                  : 'text-brand-text-muted hover:text-brand-text-secondary',
              )
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
