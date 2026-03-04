import { Link, useNavigate } from "react-router-dom";
import { Search, Settings, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { CollectKitLogo } from "@/components/illustrations/CollectKitLogo";
import { useAuthStore } from "@/stores/useAuthStore";
import { Badge } from "@/components/ui/Badge";

export function NavBar() {
  const { isAuthenticated, profile, isPro, logout } = useAuthStore();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="shrink-0" aria-label="CollectKit home">
          <CollectKitLogo className="h-8" />
        </Link>

        {isAuthenticated && (
          <>
            {/* Desktop search */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-graphite" />
                <input
                  type="text"
                  placeholder="Search your collection..."
                  className="w-full rounded-input border border-border bg-surface pl-10 pr-4 py-2 text-sm text-ivory placeholder:text-graphite focus:outline-none focus:ring-2 focus:ring-amber/50 focus:border-amber transition-colors"
                />
              </div>
            </div>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-3">
              {isPro && <Badge variant="pro">PRO</Badge>}
              <Link to="/settings" className="rounded-lg p-2 text-ash hover:text-ivory hover:bg-surface-elevated transition-colors" aria-label="Settings">
                <Settings className="h-5 w-5" />
              </Link>
              <button onClick={handleLogout} className="rounded-lg p-2 text-ash hover:text-ivory hover:bg-surface-elevated transition-colors" aria-label="Log out">
                <LogOut className="h-5 w-5" />
              </button>
              <Link to={`/@${profile?.username ?? ""}`} className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-surface-elevated border border-border flex items-center justify-center text-xs font-heading font-semibold text-amber">
                  {profile?.display_name?.charAt(0) ?? profile?.username?.charAt(0) ?? "?"}
                </div>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden rounded-lg p-2 text-ash hover:text-ivory"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </>
        )}

        {!isAuthenticated && (
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-ash hover:text-ivory transition-colors">
              Log in
            </Link>
            <Link
              to="/signup"
              className="rounded-button bg-amber px-4 py-2 text-sm font-heading font-medium text-bg hover:bg-amber-light transition-colors"
            >
              Start Free
            </Link>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && isAuthenticated && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-3 space-y-2">
          <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-ash hover:text-ivory">
            My Collection
          </Link>
          <Link to="/explore" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-ash hover:text-ivory">
            Explore Trades
          </Link>
          <Link to={`/@${profile?.username ?? ""}`} onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-ash hover:text-ivory">
            My Profile
          </Link>
          <Link to="/settings" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-ash hover:text-ivory">
            Settings
          </Link>
          <button onClick={handleLogout} className="block py-2 text-sm text-rose">
            Log out
          </button>
        </div>
      )}
    </nav>
  );
}
