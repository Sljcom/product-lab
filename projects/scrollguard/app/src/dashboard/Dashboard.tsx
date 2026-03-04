import { useState } from "react";
import clsx from "clsx";
import DailyView from "./tabs/DailyView";
import WeeklyView from "./tabs/WeeklyView";
import SettingsView from "./tabs/SettingsView";

type Tab = "daily" | "weekly" | "settings";

function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("daily");

  return (
    <div className="mx-auto min-h-screen max-w-4xl bg-gray-50">
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-gray-900">ScrollGuard</h1>
          <p className="text-xs text-gray-400">
            A fitness tracker for your attention
          </p>
        </div>

        <nav className="mt-4 flex gap-1">
          {(
            [
              { key: "daily", label: "Today" },
              { key: "weekly", label: "This Week" },
              { key: "settings", label: "Settings" },
            ] as const
          ).map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={clsx(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                activeTab === key
                  ? "bg-gray-900 text-white"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-700",
              )}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="p-6">
        {activeTab === "daily" && <DailyView />}
        {activeTab === "weekly" && <WeeklyView />}
        {activeTab === "settings" && <SettingsView />}
      </main>
    </div>
  );
}

export default Dashboard;
