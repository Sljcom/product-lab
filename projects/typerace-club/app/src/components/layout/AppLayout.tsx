import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { CookieConsent } from '@/components/ui/CookieConsent';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-ink text-cloud flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-mist py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-fog font-sans">
          <span>TypeRace.club — Race every day.</span>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-cloud transition-colors">Privacy</a>
            <a href="/leaderboard" className="hover:text-cloud transition-colors">Leaderboard</a>
          </div>
        </div>
      </footer>
      <CookieConsent />
    </div>
  );
}
