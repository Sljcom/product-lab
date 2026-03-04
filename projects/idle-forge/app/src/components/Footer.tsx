import { Link, useLocation } from "react-router-dom";
import { Logo } from "./Logo";

export function Footer() {
  const location = useLocation();
  if (location.pathname === "/play") return null;

  return (
    <footer className="border-t border-ash/30 bg-shadow">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between">
        <Logo className="h-6" />
        <div className="flex gap-6 text-sm text-smoke">
          <Link to="/privacy" className="transition-colors hover:text-parchment">
            Privacy Policy
          </Link>
          <Link to="/settings" className="transition-colors hover:text-parchment">
            Settings
          </Link>
        </div>
        <p className="text-xs text-iron">
          &copy; {new Date().getFullYear()} IdleForge
        </p>
      </div>
    </footer>
  );
}
