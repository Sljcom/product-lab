import { NavLink, Link } from "react-router-dom";
import clsx from "clsx";
import { Zap } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { XPBadge } from "@/components/XPBadge";

const NAV_LINKS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/sprints", label: "Catalog" },
  { to: "/progress", label: "Progress" },
  { to: "/settings", label: "Settings" },
] as const;

export function Header() {
  const profile = useAuthStore((s) => s.profile);

  return (
    <header className="hidden border-b border-gray-200 bg-white md:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link to="/dashboard" className="flex items-center gap-2 font-bold text-primary-600">
          <Zap className="size-6 fill-primary-600" />
          <span className="text-xl">SkillSprint</span>
        </Link>
        <nav className="flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                clsx(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary-50 text-primary-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {profile ? (
            <>
              <XPBadge xp={profile.total_xp} />
              <span className="text-sm font-medium text-gray-700">
                Lv. {profile.level}
              </span>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}
