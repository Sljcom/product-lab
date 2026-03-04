import { useLocation, Link } from "react-router-dom";
import { Home, Flower2, CalendarDays, Settings } from "lucide-react";
import clsx from "clsx";

const NAV_ITEMS = [
  { path: "/dashboard", label: "Today", icon: Home },
  { path: "/garden", label: "Garden", icon: Flower2 },
  { path: "/history", label: "History", icon: CalendarDays },
  { path: "/settings", label: "Settings", icon: Settings },
] as const;

function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 z-40">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={clsx(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors",
                isActive
                  ? "text-green-600 dark:text-green-400"
                  : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300",
              )}
            >
              <Icon className="size-5" />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
