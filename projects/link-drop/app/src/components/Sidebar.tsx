import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";
import { FolderOpen, Heart, Compass, Settings, Plus } from "lucide-react";
import { useUiStore } from "@/store/uiStore";
import { useDrops } from "@/hooks/useDrops";
import { useAuth } from "@/hooks/useAuth";

export function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();
  const { data: drops } = useDrops(user?.id);
  const { openCreateDropModal, sidebarOpen, setSidebarOpen } = useUiStore();

  const navItems = [
    { to: "/dashboard", label: "My Drops", icon: FolderOpen },
    { to: "/dashboard?tab=following", label: "Following", icon: Heart },
    { to: "/explore", label: "Explore", icon: Compass },
    { to: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={clsx(
          "fixed top-14 left-0 z-20 h-[calc(100vh-3.5rem)] w-64 border-r border-border bg-surface",
          "transition-transform duration-200 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col overflow-y-auto p-4">
          {/* Nav links */}
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname + location.search === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={clsx(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary-50 text-primary-600"
                      : "text-text-secondary hover:bg-surface-alt hover:text-text-primary"
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Divider */}
          <div className="my-4 border-t border-border" />

          {/* Drops list */}
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
              My Drops
            </span>
            <button
              onClick={openCreateDropModal}
              className="rounded p-0.5 text-text-tertiary transition-colors hover:bg-surface-alt hover:text-text-primary"
              aria-label="Create new Drop"
            >
              <Plus className="size-4" />
            </button>
          </div>

          <div className="flex flex-col gap-0.5">
            {drops?.map((drop) => (
              <Link
                key={drop.id}
                to={`/drops/${drop.id}`}
                onClick={() => setSidebarOpen(false)}
                className={clsx(
                  "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors",
                  location.pathname === `/drops/${drop.id}`
                    ? "bg-primary-50 text-primary-600"
                    : "text-text-secondary hover:bg-surface-alt hover:text-text-primary"
                )}
              >
                <FolderOpen className="size-3.5 shrink-0" />
                <span className="truncate">{drop.title}</span>
                <span className="ml-auto text-xs text-text-tertiary">
                  {drop.link_count ?? 0}
                </span>
              </Link>
            ))}
            {(!drops || drops.length === 0) && (
              <p className="px-3 py-2 text-xs text-text-tertiary">
                No drops yet
              </p>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
