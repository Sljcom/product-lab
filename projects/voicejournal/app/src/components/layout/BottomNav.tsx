import { useLocation, useNavigate } from "react-router-dom";
import { Mic, BookOpen, BarChart3, Settings } from "lucide-react";
import clsx from "clsx";

const NAV_ITEMS = [
  { path: "/record", icon: Mic, label: "Record" },
  { path: "/journal", icon: BookOpen, label: "Journal" },
  { path: "/dashboard", icon: BarChart3, label: "Dashboard" },
  { path: "/settings", icon: Settings, label: "Settings" },
] as const;

function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white pb-safe">
      <div className="mx-auto flex max-w-lg items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={clsx(
                "flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors",
                isActive
                  ? "text-indigo-600"
                  : "text-gray-400 hover:text-gray-600"
              )}
            >
              <Icon className="size-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
