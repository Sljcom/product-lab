import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search } from "lucide-react";
import clsx from "clsx";
import { LinkDropLogo } from "@/components/illustrations/LinkDropLogo";
import { Button } from "@/components/Button";
import { useAuth } from "@/hooks/useAuth";

export function NavBar() {
  const { isAuthenticated, signOut } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLanding = location.pathname === "/";

  return (
    <nav className="sticky top-0 z-30 border-b border-border bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" aria-label="LinkDrop home">
          <LinkDropLogo />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-4 sm:flex">
          {isAuthenticated ? (
            <>
              <Link
                to="/explore"
                className={clsx(
                  "flex items-center gap-1.5 text-sm font-medium transition-colors",
                  location.pathname === "/explore"
                    ? "text-primary-500"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <Search className="size-4" />
                Explore
              </Link>
              <Link
                to="/dashboard"
                className={clsx(
                  "text-sm font-medium transition-colors",
                  location.pathname === "/dashboard"
                    ? "text-primary-500"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                Dashboard
              </Link>
              <Link
                to="/settings"
                className={clsx(
                  "text-sm font-medium transition-colors",
                  location.pathname === "/settings"
                    ? "text-primary-500"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                Settings
              </Link>
              <Button variant="ghost" size="sm" onClick={() => void signOut()}>
                Sign Out
              </Button>
            </>
          ) : (
            <>
              {!isLanding && (
                <Link
                  to="/explore"
                  className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                >
                  Explore
                </Link>
              )}
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Log In
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="rounded-md p-1.5 text-text-secondary hover:bg-surface-alt sm:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-surface px-4 py-3 sm:hidden">
          <div className="flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="rounded-md px-3 py-2 text-sm font-medium text-text-primary hover:bg-surface-alt"
                  onClick={() => setMobileOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/explore"
                  className="rounded-md px-3 py-2 text-sm font-medium text-text-primary hover:bg-surface-alt"
                  onClick={() => setMobileOpen(false)}
                >
                  Explore
                </Link>
                <Link
                  to="/settings"
                  className="rounded-md px-3 py-2 text-sm font-medium text-text-primary hover:bg-surface-alt"
                  onClick={() => setMobileOpen(false)}
                >
                  Settings
                </Link>
                <button
                  onClick={() => {
                    void signOut();
                    setMobileOpen(false);
                  }}
                  className="rounded-md px-3 py-2 text-left text-sm font-medium text-text-secondary hover:bg-surface-alt"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/explore"
                  className="rounded-md px-3 py-2 text-sm font-medium text-text-primary hover:bg-surface-alt"
                  onClick={() => setMobileOpen(false)}
                >
                  Explore
                </Link>
                <Link
                  to="/login"
                  className="rounded-md px-3 py-2 text-sm font-medium text-text-primary hover:bg-surface-alt"
                  onClick={() => setMobileOpen(false)}
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="rounded-md px-3 py-2 text-sm font-medium text-primary-500 hover:bg-surface-alt"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
