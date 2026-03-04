import { type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Search, Plus, Settings, LogOut, ChevronLeft, ChevronRight,
  Upload, User, Crown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/store/ui.store';
import { useAuth } from '@/hooks/useAuth';
import { useSubscription } from '@/hooks/useSubscription';
import { supabase } from '@/lib/supabase';
import { PromptbookLogo } from '@/components/illustrations/Logo';
import { Button } from '@/components/ui/Button';

interface AppShellProps {
  children: ReactNode;
  sidebar?: ReactNode;
}

export function AppShell({ children, sidebar }: AppShellProps) {
  const { sidebarOpen, toggleSidebar, setSearchOpen, openPromptModal } = useUiStore();
  const { user } = useAuth();
  const { isPro } = useSubscription();
  const navigate = useNavigate();

  async function handleSignOut() {
    if (supabase) await supabase.auth.signOut();
    navigate('/');
  }

  return (
    <div className="flex h-screen bg-pb-bg overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 240, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="flex-shrink-0 overflow-hidden border-r border-pb-border bg-pb-surface"
          >
            <div className="flex h-full w-60 flex-col">
              {/* Logo */}
              <div className="flex items-center justify-between px-4 py-4 border-b border-pb-border">
                <Link to="/app">
                  <PromptbookLogo size="sm" variant="full" />
                </Link>
              </div>

              {/* Quick actions */}
              <div className="px-3 py-3 space-y-1">
                <SidebarButton
                  icon={<Plus size={16} />}
                  onClick={() => openPromptModal()}
                  primary
                >
                  New Prompt
                </SidebarButton>
                <SidebarButton
                  icon={<Search size={16} />}
                  onClick={() => setSearchOpen(true)}
                  shortcut="⌘K"
                >
                  Search
                </SidebarButton>
              </div>

              {/* Navigation */}
              <div className="px-3 py-2 border-t border-pb-border">
                <p className="px-2 py-1 text-xs font-medium text-pb-muted uppercase tracking-wider">Library</p>
                <NavItem to="/app" icon={<BookOpen size={15} />}>All Prompts</NavItem>
                <NavItem to="/app/import" icon={<Upload size={15} />}>Import</NavItem>
              </div>

              {/* Dynamic sidebar content (tags list) */}
              {sidebar && (
                <div className="flex-1 overflow-y-auto px-3 py-2 border-t border-pb-border">
                  {sidebar}
                </div>
              )}

              {/* Bottom actions */}
              <div className="mt-auto border-t border-pb-border px-3 py-3 space-y-1">
                {!isPro && (
                  <Link to="/pricing">
                    <div className="flex items-center gap-2 rounded-lg border border-pb-violet/30 bg-pb-violet/5 px-3 py-2 cursor-pointer hover:bg-pb-violet/10 transition-colors">
                      <Crown size={14} className="text-pb-violet" />
                      <span className="text-xs text-pb-violet-light font-medium">Upgrade to Pro</span>
                    </div>
                  </Link>
                )}
                {user && (
                  <NavItem to="/app/settings" icon={<Settings size={15} />}>Settings</NavItem>
                )}
                {user ? (
                  <SidebarButton icon={<LogOut size={15} />} onClick={handleSignOut}>
                    Sign out
                  </SidebarButton>
                ) : (
                  <NavItem to="/signin" icon={<User size={15} />}>Sign in</NavItem>
                )}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-3 border-b border-pb-border bg-pb-bg px-4 py-3">
          <button
            onClick={toggleSidebar}
            className="rounded-md p-1.5 text-pb-muted hover:text-pb-body hover:bg-pb-border/40 transition-colors"
            aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          >
            {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
          {!sidebarOpen && <PromptbookLogo size="sm" variant="icon" />}
          <div className="flex-1" />
          <Button size="sm" variant="primary" onClick={() => openPromptModal()}>
            <Plus size={15} />
            New Prompt
          </Button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

interface SidebarButtonProps {
  icon: ReactNode;
  children: ReactNode;
  onClick?: () => void;
  primary?: boolean;
  shortcut?: string;
}

function SidebarButton({ icon, children, onClick, primary, shortcut }: SidebarButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors',
        primary
          ? 'bg-pb-violet text-white hover:bg-pb-violet-dark'
          : 'text-pb-body hover:bg-pb-border/40 hover:text-pb-heading',
      )}
    >
      {icon}
      <span className="flex-1 text-left">{children}</span>
      {shortcut && <span className="text-xs text-pb-muted">{shortcut}</span>}
    </button>
  );
}

interface NavItemProps {
  to: string;
  icon: ReactNode;
  children: ReactNode;
}

function NavItem({ to, icon, children }: NavItemProps) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-pb-body hover:bg-pb-border/40 hover:text-pb-heading transition-colors"
    >
      {icon}
      {children}
    </Link>
  );
}
