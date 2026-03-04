import { NavLink } from "react-router-dom";
import { LayoutDashboard, ArrowLeftRight, Plus, BarChart3, Settings } from "lucide-react";
import clsx from "clsx";
import { useUIStore } from "@/stores/useUIStore.ts";

export function BottomNav() {
  const openAddTransaction = useUIStore((s) => s.openAddTransaction);

  const items = [
    { to: "/", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/transactions", icon: ArrowLeftRight, label: "History" },
    { to: "#add", icon: Plus, label: "Add", isSpecial: true },
    { to: "/insights", icon: BarChart3, label: "Insights" },
    { to: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface lg:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around">
        {items.map((item) =>
          item.isSpecial ? (
            <button
              key="add"
              onClick={openAddTransaction}
              className="-mt-5 flex size-14 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
              aria-label="Add transaction"
            >
              <Plus className="size-7" />
            </button>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                clsx(
                  "flex flex-col items-center gap-0.5 px-3 py-2 text-[11px] font-medium transition-colors",
                  isActive ? "text-primary-600" : "text-text-muted",
                )
              }
            >
              <item.icon className="size-5" />
              <span>{item.label}</span>
            </NavLink>
          ),
        )}
      </div>
    </nav>
  );
}
