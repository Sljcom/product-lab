import { Link, useLocation } from "react-router-dom";
import { Settings, Trophy, Flame } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./Logo";

export function NavBar() {
  const location = useLocation();
  const isGame = location.pathname === "/play";

  if (isGame) return null;

  return (
    <nav className="sticky top-0 z-40 border-b border-ash/40 bg-shadow/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="transition-opacity hover:opacity-80">
          <Logo className="h-8" />
        </Link>

        <div className="flex items-center gap-1">
          <NavLink to="/play" icon={<Flame className="size-4" />} label="Play" current={location.pathname} />
          <NavLink to="/leaderboard" icon={<Trophy className="size-4" />} label="Leaderboard" current={location.pathname} />
          <NavLink to="/settings" icon={<Settings className="size-4" />} label="Settings" current={location.pathname} />
        </div>
      </div>
    </nav>
  );
}

interface NavLinkProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  current: string;
}

function NavLink({ to, icon, label, current }: NavLinkProps) {
  const active = current === to;
  return (
    <Link
      to={to}
      className={clsx(
        "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "bg-ember/10 text-ember"
          : "text-smoke hover:bg-steel hover:text-parchment"
      )}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}
