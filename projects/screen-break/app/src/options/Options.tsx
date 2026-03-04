import { useState } from "react";
import { BarChart3, Settings, Lock } from "lucide-react";
import clsx from "clsx";
import Logo from "../components/illustrations/Logo.tsx";
import DashboardPage from "./pages/DashboardPage.tsx";
import SettingsPage from "./pages/SettingsPage.tsx";
import PrivacyPage from "./pages/PrivacyPage.tsx";
import { useTheme } from "../hooks/useTheme.ts";

type Page = "dashboard" | "settings" | "privacy";

const NAV_ITEMS: { id: Page; label: string; icon: typeof BarChart3 }[] = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
  { id: "privacy", label: "Privacy", icon: Lock },
];

function Options() {
  const [activePage, setActivePage] = useState<Page>("dashboard");

  // Initialize theme
  useTheme();

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Logo className="h-7" />
          <nav className="flex gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActivePage(id)}
                className={clsx(
                  "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  activePage === id
                    ? "bg-primary/10 text-primary"
                    : "text-text-secondary hover:bg-surface-hover hover:text-text"
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-4xl px-6 py-8">
        {activePage === "dashboard" && <DashboardPage />}
        {activePage === "settings" && <SettingsPage />}
        {activePage === "privacy" && <PrivacyPage />}
      </main>
    </div>
  );
}

export default Options;
