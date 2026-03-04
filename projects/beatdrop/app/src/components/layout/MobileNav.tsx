import { Link, useLocation } from "react-router-dom";
import { Music, Compass, Users, Trophy, User } from "lucide-react";
import clsx from "clsx";

const NAV_ITEMS = [
  { to: "/make", icon: Music, label: "Make" },
  { to: "/explore", icon: Compass, label: "Explore" },
  { to: "/jam", icon: Users, label: "Jam" },
  { to: "/challenges", icon: Trophy, label: "Challenges" },
  { to: "/my-beats", icon: User, label: "Profile" },
] as const;

function MobileNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-bg-primary/95 backdrop-blur-xl sm:hidden">
      <div className="flex items-center justify-around py-2">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.to;
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={clsx(
                "flex flex-col items-center gap-0.5 px-3 py-1 rounded-[var(--radius-md)] transition-colors",
                isActive ? "text-violet" : "text-text-muted",
              )}
            >
              <Icon className="size-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default MobileNav;
