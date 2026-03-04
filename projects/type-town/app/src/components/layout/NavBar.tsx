import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Zap, Trophy, BarChart2, Settings, Calendar, Menu, X } from "lucide-react";
import TypeTownLogo from "@/components/icons/TypeTownLogo";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface NavBarProps {
  username?: string;
  isPro?: boolean;
  onLogout?: () => void;
}

const navLinks = [
  { to: "/race", label: "Race", icon: Zap },
  { to: "/daily", label: "Daily", icon: Calendar },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
];

function NavBar({ username, isPro, onLogout }: NavBarProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <nav className="sticky top-0 z-40 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="shrink-0" aria-label="TypeTown home">
            <TypeTownLogo className="h-7" />
          </Link>

          <div className="hidden items-center gap-1 sm:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive(link.to)
                    ? "bg-brand-accent-muted text-brand-accent"
                    : "text-brand-text-secondary hover:text-brand-text hover:bg-brand-elevated",
                )}
              >
                <link.icon className="size-4" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {username ? (
            <>
              <Link
                to="/dashboard"
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive("/dashboard")
                    ? "bg-brand-accent-muted text-brand-accent"
                    : "text-brand-text-secondary hover:text-brand-text hover:bg-brand-elevated",
                )}
              >
                <BarChart2 className="size-4" />
                <span className="hidden sm:inline">Stats</span>
              </Link>
              <Link
                to="/settings"
                aria-label="Settings"
                className="rounded-lg p-1.5 text-brand-text-secondary hover:text-brand-text hover:bg-brand-elevated transition-colors"
              >
                <Settings className="size-4" />
              </Link>
              <div className="hidden items-center gap-2 sm:flex">
                <span className="text-sm font-medium text-brand-text">{username}</span>
                {isPro && <Badge variant="pro">PRO</Badge>}
              </div>
              {onLogout && (
                <Button variant="ghost" size="sm" onClick={onLogout}>
                  Log out
                </Button>
              )}
            </>
          ) : (
            <>
              <Link to="/auth/login" className="hidden sm:block">
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link to="/auth/signup" className="hidden sm:block">
                <Button variant="primary" size="sm">Sign up</Button>
              </Link>
            </>
          )}

          {/* Mobile menu button */}
          <button
            className="rounded-lg p-1.5 text-brand-text-secondary hover:text-brand-text hover:bg-brand-elevated transition-colors sm:hidden"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="border-t border-brand-border bg-brand-bg px-4 pb-4 pt-2 sm:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive(link.to)
                    ? "bg-brand-accent-muted text-brand-accent"
                    : "text-brand-text-secondary hover:text-brand-text hover:bg-brand-elevated",
                )}
              >
                <link.icon className="size-4" />
                {link.label}
              </Link>
            ))}
            {!username && (
              <div className="mt-2 flex gap-2 border-t border-brand-border pt-3">
                <Link to="/auth/login" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full">Log in</Button>
                </Link>
                <Link to="/auth/signup" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">Sign up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
