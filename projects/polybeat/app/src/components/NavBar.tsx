import { Link, useLocation } from "react-router-dom";
import { Trophy, Shield } from "lucide-react";
import { Logo } from "./icons/Logo.tsx";
import { ROUTES } from "@/lib/constants.ts";
import clsx from "clsx";

export function NavBar() {
  const location = useLocation();
  const isPlaying = location.pathname.startsWith("/play");

  // Hide navbar during gameplay for immersion
  if (isPlaying) return null;

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-void/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link to={ROUTES.home} aria-label="PolyBeat Home">
          <Logo className="h-7" />
        </Link>

        <div className="flex items-center gap-1">
          <Link
            to={ROUTES.leaderboard}
            className={clsx(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              location.pathname === ROUTES.leaderboard
                ? "bg-surface-light text-cyan-beat"
                : "text-text-secondary hover:bg-surface-light hover:text-text-primary"
            )}
          >
            <Trophy className="size-4" />
            <span className="hidden sm:inline">Leaderboard</span>
          </Link>

          <Link
            to={ROUTES.privacy}
            className={clsx(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              location.pathname === ROUTES.privacy
                ? "bg-surface-light text-cyan-beat"
                : "text-text-secondary hover:bg-surface-light hover:text-text-primary"
            )}
          >
            <Shield className="size-4" />
            <span className="hidden sm:inline">Privacy</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
