import { NavLink } from "react-router-dom";
import { Map, Clock, MapPin, Settings } from "lucide-react";
import { Logo } from "./Logo";

interface NavBarProps {
  layout: "desktop" | "mobile";
}

const navItems = [
  { to: "/map", icon: Map, label: "Map" },
  { to: "/history", icon: Clock, label: "History" },
  { to: "/places", icon: MapPin, label: "Places" },
  { to: "/settings", icon: Settings, label: "Settings" },
] as const;

export function NavBar({ layout }: NavBarProps) {
  if (layout === "mobile") {
    return (
      <nav className="fixed bottom-0 inset-x-0 bg-surface border-t border-border z-30 pb-safe">
        <div className="flex items-stretch">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center gap-0.5 py-3 transition-colors focus:outline-none ${
                  isActive
                    ? "text-accent"
                    : "text-ink-tertiary hover:text-ink-secondary"
                }`
              }
              aria-label={label}
            >
              <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              <span className="text-xs font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    );
  }

  // Desktop sidebar nav
  return (
    <nav className="w-56 bg-surface border-r border-border flex flex-col h-full shrink-0">
      <div className="p-5 border-b border-border">
        <Logo size={28} />
      </div>
      <div className="flex-1 p-3 flex flex-col gap-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
                isActive
                  ? "bg-accent/10 text-accent"
                  : "text-ink-secondary hover:bg-bg hover:text-ink-primary"
              }`
            }
          >
            <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
