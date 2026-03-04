import { BarChart3, Shield, Dumbbell, Settings } from "lucide-react";
import clsx from "clsx";

type TabId = "daily" | "focus" | "exercise" | "settings";

interface NavTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; icon: typeof BarChart3 }[] = [
  { id: "daily", label: "Today", icon: BarChart3 },
  { id: "focus", label: "Focus", icon: Shield },
  { id: "exercise", label: "Break", icon: Dumbbell },
  { id: "settings", label: "Settings", icon: Settings },
];

function NavTabs({ activeTab, onTabChange }: NavTabsProps) {
  return (
    <nav className="flex border-t border-border bg-surface">
      {TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onTabChange(id)}
          className={clsx(
            "flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors",
            activeTab === id
              ? "text-primary"
              : "text-text-muted hover:text-text-secondary"
          )}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </nav>
  );
}

export type { TabId };
export default NavTabs;
