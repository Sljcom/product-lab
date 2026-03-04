import { Link, useLocation } from "react-router-dom";
import { Compass, LayoutGrid, LogIn, LogOut, Zap } from "lucide-react";
import clsx from "clsx";
import { supabase, isDemoMode } from "@/lib/supabase";
import { useAuthStore } from "@/stores/useAuthStore";
import SoundShelfLogo from "@/components/illustrations/SoundShelfLogo";

const NAV_LINKS = [
  { to: "/mixer", label: "Mixer" },
  { to: "/explore", label: "Explore" },
];

function NavBar() {
  const location = useLocation();
  const { user, plan } = useAuthStore();

  async function handleSignOut() {
    if (!isDemoMode) {
      await supabase.auth.signOut();
    }
    window.location.href = "/";
  }

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-800/60 bg-shelf-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <SoundShelfLogo className="h-7" />
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={clsx(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                location.pathname === to
                  ? "bg-amber-500/10 text-amber-400"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              )}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {user ? (
            <>
              {plan === "free" && (
                <Link
                  to="/upgrade"
                  className="hidden sm:flex items-center gap-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 text-sm font-medium text-amber-400 hover:bg-amber-500/20 transition-colors"
                >
                  <Zap className="size-3.5" />
                  Upgrade
                </Link>
              )}
              <Link
                to="/dashboard"
                className={clsx(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  location.pathname === "/dashboard"
                    ? "bg-amber-500/10 text-amber-400"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                )}
              >
                <LayoutGrid className="size-4" />
                <span className="hidden sm:inline">My Shelves</span>
              </Link>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-500 hover:text-slate-300 hover:bg-slate-800/60 transition-colors"
                aria-label="Sign out"
              >
                <LogOut className="size-4" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
              >
                <LogIn className="size-4" />
                Log in
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-amber-500 px-4 py-1.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
