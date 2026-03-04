import { Link, useLocation } from "react-router-dom";
import { Home, Swords, CalendarDays, GalleryHorizontalEnd, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/play", icon: Swords, label: "Play" },
  { to: "/challenge", icon: CalendarDays, label: "Challenge" },
  { to: "/gallery", icon: GalleryHorizontalEnd, label: "Gallery" },
  { to: "/profile", icon: User, label: "Profile" },
];

export function MobileNav() {
  const { pathname } = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-dim bg-charcoal/95 backdrop-blur-sm md:hidden">
      <div className="flex items-center justify-around px-2 py-2 safe-area-bottom">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = pathname === to || (to !== "/" && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors",
                isActive ? "text-cyan" : "text-ash hover:text-white"
              )}
              aria-label={label}
            >
              <Icon size={20} strokeWidth={isActive ? 2 : 1.5} />
              <span className="text-[9px] font-pixel">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
