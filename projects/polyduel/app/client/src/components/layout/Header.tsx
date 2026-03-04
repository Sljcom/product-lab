import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";

export function Header() {
  const location = useLocation();
  const isGame = location.pathname.startsWith("/play");

  // Hide header during gameplay to maximize screen space
  if (isGame) return null;

  return (
    <header className="border-b border-border bg-bg-secondary/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="mx-auto max-w-5xl flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-white text-sm group-hover:scale-110 transition-transform">
            PD
          </div>
          <span className="font-bold text-lg text-text-primary">PolyDuel</span>
        </Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/daily" active={location.pathname === "/daily"}>
            Daily
          </NavLink>
          <NavLink to="/menu" active={location.pathname === "/menu"}>
            Play
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

interface NavLinkProps {
  to: string;
  active: boolean;
  children: React.ReactNode;
}

function NavLink({ to, active, children }: NavLinkProps) {
  return (
    <Link
      to={to}
      className={clsx(
        "text-sm font-medium transition-colors",
        active ? "text-accent" : "text-text-secondary hover:text-text-primary"
      )}
    >
      {children}
    </Link>
  );
}
