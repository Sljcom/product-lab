'use client';

import { AuthGuard } from '@/features/auth/auth-guard';
import { CelebrationOverlay } from '@/features/milestones/celebration-overlay';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, TrendingDown, Award, Settings } from 'lucide-react';
import { clsx } from 'clsx';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Strategies', href: '/strategies', icon: TrendingDown },
  { label: 'Badges', href: '/badges', icon: Award },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
        {/* Desktop top nav */}
        <nav aria-label="Main navigation" className="sticky top-0 z-40 hidden items-center justify-between border-b border-gray-200 bg-white/80 px-6 py-3 backdrop-blur-sm lg:flex">
          <Link href="/dashboard" className="text-lg font-bold text-emerald-600">DebtFree</Link>
          <div className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={clsx(
                    'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600 hover:bg-gray-100',
                  )}
                >
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Content */}
        <main className="mx-auto max-w-2xl px-4 py-6 lg:max-w-4xl">
          {children}
        </main>

        {/* Mobile bottom nav */}
        <nav aria-label="Mobile navigation" className="fixed bottom-0 inset-x-0 z-40 flex items-center justify-around border-t border-gray-200 bg-white py-2 lg:hidden">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                  'flex flex-col items-center gap-0.5 px-3 py-1 text-xs',
                  isActive ? 'text-emerald-600' : 'text-gray-400',
                )}
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <CelebrationOverlay />
      </div>
    </AuthGuard>
  );
}
