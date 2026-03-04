import { NavLink } from "react-router-dom";
import clsx from "clsx";
import { Layers, ArrowLeftRight, Star, User } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";

export function BottomNav() {
  const profile = useAuthStore((s) => s.profile);

  const items = [
    { to: "/dashboard", icon: Layers, label: "Collection" },
    { to: "/explore", icon: ArrowLeftRight, label: "Trades" },
    { to: "/wishlist", icon: Star, label: "Wishlist" },
    { to: `/@${profile?.username ?? ""}`, icon: User, label: "Profile" },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-bg/95 backdrop-blur-md">
      <div className="flex items-center justify-around">
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                "flex flex-col items-center gap-0.5 px-3 py-2.5 text-[10px] font-medium transition-colors",
                isActive ? "text-amber" : "text-graphite",
              )
            }
          >
            <Icon className="h-5 w-5" strokeWidth={1.5} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
