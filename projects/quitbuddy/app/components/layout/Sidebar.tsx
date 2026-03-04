'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Users, Award, User, Sparkles } from 'lucide-react';
import { Logo } from '@/illustrations/Logo';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/groups', label: 'Groups', icon: Users },
  { href: '/milestones', label: 'Progress', icon: Award },
  { href: '/profile', label: 'Profile', icon: User },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-56 bg-white border-r border-[#E8E4DE] h-screen sticky top-0 p-4">
      <Link href="/dashboard" className="mb-8 block">
        <Logo size="md" />
      </Link>

      <nav aria-label="Main navigation" className="flex-1">
        <ul className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + '/');
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 text-sm font-medium',
                    active
                      ? 'bg-[#4A7C59]/10 text-[#4A7C59]'
                      : 'text-[#7A7F88] hover:text-[#2D3142] hover:bg-[#FAF7F2]'
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon size={18} strokeWidth={active ? 2 : 1.5} />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Pro upgrade CTA */}
      <Link
        href="/upgrade"
        className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#9B89C4]/10 text-[#9B89C4] hover:bg-[#9B89C4]/20 transition-colors text-sm font-medium mt-4"
      >
        <Sparkles size={16} />
        Upgrade to Pro
      </Link>
    </aside>
  );
}
