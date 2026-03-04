import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/features/auth/AuthContext";
import Button from "@/components/ui/Button";

function Header() {
  const { user, signOut } = useAuthStore();
  const navigate = useNavigate();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl" role="img" aria-label="dice">
            🎲
          </span>
          <span className="text-xl font-bold text-slate-900">BoardBuddy</span>
        </Link>

        <nav className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/games"
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                My Games
              </Link>
              <Link
                to="/stats"
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Stats
              </Link>
              <Link
                to="/settings"
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Settings
              </Link>
              <Button variant="ghost" size="sm" onClick={signOut}>
                Sign Out
              </Button>
            </>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/signin")}
            >
              Sign In
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
