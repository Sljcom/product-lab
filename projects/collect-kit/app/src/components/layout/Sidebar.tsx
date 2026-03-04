import { NavLink } from "react-router-dom";
import clsx from "clsx";
import { Layers, ArrowLeftRight, Star, Crown, User } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";

const NAV_ITEMS = [
  { to: "/dashboard", icon: Layers, label: "My Collection" },
  { to: "/explore", icon: ArrowLeftRight, label: "Explore Trades" },
  { to: "/wishlist", icon: Star, label: "Wishlist" },
  { to: "/upgrade", icon: Crown, label: "Upgrade to Pro" },
];

export function Sidebar() {
  const profile = useAuthStore((s) => s.profile);

  return (
    <aside className="hidden lg:flex fixed left-0 top-14 bottom-0 w-56 flex-col border-r border-border bg-bg/50 px-3 py-4">
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 rounded-button px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-amber-dim text-amber"
                  : "text-ash hover:text-ivory hover:bg-surface-elevated",
              )
            }
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={1.5} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-border pt-4">
        <NavLink
          to={`/@${profile?.username ?? ""}`}
          className={({ isActive }) =>
            clsx(
              "flex items-center gap-3 rounded-button px-3 py-2.5 text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-amber-dim text-amber"
                : "text-ash hover:text-ivory hover:bg-surface-elevated",
            )
          }
        >
          <User className="h-5 w-5 shrink-0" strokeWidth={1.5} />
          My Profile
        </NavLink>
      </div>
    </aside>
  );
}
