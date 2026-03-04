import { Link, useLocation } from "react-router-dom";
import { Logo } from "./icons/Logo.tsx";
import { ROUTES } from "@/lib/constants.ts";

export function Footer() {
  const location = useLocation();
  const isPlaying = location.pathname.startsWith("/play");

  if (isPlaying) return null;

  return (
    <footer className="border-t border-border bg-surface py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <Logo className="h-6" />
        <div className="flex gap-6 text-sm text-text-muted">
          <Link to={ROUTES.home} className="hover:text-text-secondary transition-colors">
            Home
          </Link>
          <Link to={ROUTES.leaderboard} className="hover:text-text-secondary transition-colors">
            Leaderboard
          </Link>
          <Link to={ROUTES.privacy} className="hover:text-text-secondary transition-colors">
            Privacy
          </Link>
        </div>
        <p className="text-xs text-text-muted">
          &copy; {new Date().getFullYear()} PolyBeat
        </p>
      </div>
    </footer>
  );
}
