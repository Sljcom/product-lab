import { Outlet } from 'react-router-dom';
import { NavBar } from './NavBar';
import { MobileNav } from './MobileNav';
import { DevToolsPanel } from '@/components/DevToolsPanel';

export function AppShell() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 pb-24 md:pb-6">
        <Outlet />
      </main>
      <MobileNav />
      <DevToolsPanel />
    </div>
  );
}
