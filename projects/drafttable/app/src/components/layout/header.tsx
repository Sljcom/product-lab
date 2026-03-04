import { Link } from "react-router-dom";
import { Menu, Swords, LogOut, Settings, User } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "@/stores/auth-store";
import { useAppStore } from "@/stores/app-store";
import { supabase } from "@/lib/supabase";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/button";

function Header() {
  const { user, profile } = useAuthStore();
  const { toggleSidebar } = useAppStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-surface-200 bg-white">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          {user && (
            <button
              type="button"
              onClick={toggleSidebar}
              className="rounded-lg p-1.5 text-surface-500 transition-colors hover:bg-surface-100 lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          )}
          <Link
            to={user ? ROUTES.dashboard : ROUTES.landing}
            className="flex items-center gap-2"
          >
            <Swords className="size-6 text-brand-600" />
            <span className="text-lg font-bold text-surface-900">
              DraftTable
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-surface-600 transition-colors hover:bg-surface-100"
              >
                <User className="size-4" />
                <span className="hidden sm:inline">
                  {profile?.display_name ?? user.email}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 rounded-lg border border-surface-200 bg-white py-1 shadow-lg">
                  <Link
                    to={ROUTES.settings}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-surface-600 hover:bg-surface-50"
                  >
                    <Settings className="size-4" />
                    Settings
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="size-4" />
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to={ROUTES.login}>
                <Button variant="ghost" size="sm">
                  Log in
                </Button>
              </Link>
              <Link to={ROUTES.signup}>
                <Button variant="primary" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export { Header };
