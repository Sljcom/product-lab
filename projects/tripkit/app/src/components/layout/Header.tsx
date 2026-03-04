import { Link } from "react-router-dom";
import { Map, LogOut, Settings, Menu } from "lucide-react";
import { useAuth } from "@/core/auth/useAuth";
import { Avatar } from "@/components/ui/Avatar";
import { useAppStore } from "@/stores/appStore";
import { useMediaQuery } from "@/core/hooks/useMediaQuery";

export function Header() {
  const { user, signOut } = useAuth();
  const isMobile = useMediaQuery("(max-width: 640px)");
  const toggleMobileNav = useAppStore((s) => s.toggleMobileNav);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2 text-blue-600">
          <Map className="h-6 w-6" />
          <span className="text-lg font-bold">TripKit</span>
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            {!isMobile && (
              <>
                <Link
                  to="/settings"
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                >
                  <Settings className="h-5 w-5" />
                </Link>
                <button
                  onClick={() => void signOut()}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </>
            )}
            <Avatar name={user.name || user.email} imageUrl={user.avatar_url} size="sm" />
            {isMobile && (
              <button
                onClick={toggleMobileNav}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/signin"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
