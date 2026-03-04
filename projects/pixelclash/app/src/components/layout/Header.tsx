import { Link, useNavigate } from "react-router-dom";
import { Swords, Bell, Settings, LogOut } from "lucide-react";
import { Logo } from "@/components/icons/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { useAuthStore } from "@/stores/authStore";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { to: "/play", label: "Play", icon: Swords },
  { to: "/gallery", label: "Gallery" },
  { to: "/challenge", label: "Challenge" },
];

export function Header() {
  const { user, profile } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-dim bg-charcoal/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0">
          <Logo variant="full" size="sm" />
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="px-3 py-1.5 text-sm text-ash hover:text-white transition-colors rounded-lg hover:bg-slate"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <button className="p-2 rounded-lg text-ash hover:text-white hover:bg-slate transition-colors" aria-label="Notifications">
                <Bell size={18} />
              </button>
              <Link to="/profile" className="rounded-full">
                <Avatar src={profile?.avatar_url} name={profile?.display_name ?? user.email ?? "?"} size="sm" />
              </Link>
              <Link to="/settings" className="p-2 rounded-lg text-ash hover:text-white hover:bg-slate transition-colors hidden md:flex" aria-label="Settings">
                <Settings size={18} />
              </Link>
              <button onClick={handleLogout} className="p-2 rounded-lg text-ash hover:text-hot-red hover:bg-hot-red/10 transition-colors hidden md:flex" aria-label="Sign out">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link to="/signup">
                <Button variant="primary" size="sm">Sign up</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
