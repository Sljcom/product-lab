import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Settings, LogOut, Plus } from "lucide-react";
import { supabase, DEMO_MODE } from "@/lib/supabase";
import { useAuthStore } from "@/stores/useAuthStore";
import Logo from "@/components/illustrations/Logo";
import Button from "@/components/ui/Button";

function NavBar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (!DEMO_MODE) {
      await supabase.auth.signOut();
    }
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-aged bg-cream/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to={user ? "/stories" : "/"} className="flex items-center">
          <Logo className="h-9" />
        </Link>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to="/stories">
                <Button variant="ghost" size="sm">
                  <BookOpen className="h-4 w-4" />
                  <span className="hidden sm:inline">My Stories</span>
                </Button>
              </Link>
              <Link to="/stories">
                <Button variant="primary" size="sm">
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">New Story</span>
                </Button>
              </Link>
              <Link to="/settings">
                <button className="rounded-lg p-2 text-sepia hover:bg-aged hover:text-inkwell transition-colors">
                  <Settings className="h-4 w-4" />
                </button>
              </Link>
              <button
                onClick={() => void handleLogout()}
                className="rounded-lg p-2 text-sepia hover:bg-aged hover:text-inkwell transition-colors"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="primary" size="sm">
                  Start for free
                </Button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
