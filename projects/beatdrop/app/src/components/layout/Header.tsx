import { Link, useLocation } from "react-router-dom";
import { Menu, LogIn, User } from "lucide-react";
import clsx from "clsx";
import Logo from "@/components/icons/Logo";
import Button from "@/components/ui/Button";
import { useUiStore } from "@/stores/ui-store";
import { useAuthStore } from "@/stores/auth-store";
import { useIsDesktop } from "@/hooks/use-media-query";

const NAV_LINKS = [
  { to: "/make", label: "Make" },
  { to: "/explore", label: "Explore" },
  { to: "/jam", label: "Jam" },
  { to: "/challenges", label: "Challenges" },
] as const;

function Header() {
  const location = useLocation();
  const isDesktop = useIsDesktop();
  const { toggleSidebar, openModal } = useUiStore();
  const user = useAuthStore((s) => s.user);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-border bg-bg-primary/80 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4">
        {/* Left: logo + mobile menu */}
        <div className="flex items-center gap-3">
          {!isDesktop && (
            <button
              onClick={toggleSidebar}
              className="text-text-muted hover:text-text-body transition-colors p-1.5 rounded-[var(--radius-sm)] hover:bg-bg-elevated"
              aria-label="Menu"
            >
              <Menu className="size-5" />
            </button>
          )}
          <Link to="/" className="flex items-center">
            <Logo className="h-8" />
          </Link>
        </div>

        {/* Center: nav links (desktop only) */}
        {isDesktop && (
          <nav className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={clsx(
                  "px-3 py-2 rounded-[var(--radius-md)] text-sm font-medium transition-colors",
                  location.pathname === link.to
                    ? "text-violet"
                    : "text-text-muted hover:text-text-body hover:bg-bg-elevated",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Right: auth */}
        <div className="flex items-center gap-2">
          {user ? (
            <Link
              to="/my-beats"
              className="flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-md)] text-sm text-text-muted hover:text-text-body hover:bg-bg-elevated transition-colors"
            >
              <User className="size-4" />
              <span className="hidden sm:inline">{user.profile.displayName}</span>
            </Link>
          ) : (
            <Button size="sm" onClick={() => openModal("auth")}>
              <LogIn className="size-4" />
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
