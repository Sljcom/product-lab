import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  PenLine,
  Sparkles,
  Clock,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface NavItem {
  path: string;
  icon: LucideIcon;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { path: "/", icon: LayoutDashboard, label: "Home" },
  { path: "/log", icon: PenLine, label: "Log" },
  { path: "/insights", icon: Sparkles, label: "Insights" },
  { path: "/history", icon: Clock, label: "History" },
  { path: "/settings", icon: Settings, label: "Settings" },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav aria-label="Main navigation" className="fixed bottom-0 left-1/2 z-40 w-full max-w-lg -translate-x-1/2 rounded-t-2xl border-t border-dusk-light bg-dusk pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.path);
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                "relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 transition-colors",
                isActive ? "text-lavender" : "text-mist hover:text-moonlight"
              )}
            >
              {isActive && (
                <span className="absolute -top-1 h-1 w-1 rounded-full bg-lavender" />
              )}
              <Icon
                className="size-5"
                strokeWidth={isActive ? 2.5 : 1.75}
              />
              <span className="text-[10px] font-medium leading-tight">
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
