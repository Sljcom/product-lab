import { useState, useEffect } from "react";
import Logo from "../components/illustrations/Logo.tsx";
import NavTabs from "./components/NavTabs.tsx";
import type { TabId } from "./components/NavTabs.tsx";
import DailyView from "./views/DailyView.tsx";
import FocusView from "./views/FocusView.tsx";
import ExerciseView from "./views/ExerciseView.tsx";
import SettingsView from "./views/SettingsView.tsx";
import WelcomeView from "./views/WelcomeView.tsx";
import { getIsFirstRun } from "../shared/storage-api.ts";
import { useTheme } from "../hooks/useTheme.ts";

function Popup() {
  const [activeTab, setActiveTab] = useState<TabId>("daily");
  const [isFirstRun, setIsFirstRun] = useState<boolean | null>(null);

  // Initialize theme
  useTheme();

  useEffect(() => {
    getIsFirstRun().then(setIsFirstRun);
  }, []);

  if (isFirstRun === null) {
    return (
      <div className="flex h-[500px] w-[400px] items-center justify-center bg-bg">
        <div className="h-6 w-6 animate-pulse rounded-full bg-primary/20" />
      </div>
    );
  }

  if (isFirstRun) {
    return (
      <div className="h-[500px] w-[400px] overflow-auto bg-bg">
        <WelcomeView onComplete={() => setIsFirstRun(false)} />
      </div>
    );
  }

  return (
    <div className="flex h-[500px] w-[400px] flex-col bg-bg">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <Logo className="h-5" />
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        {activeTab === "daily" && <DailyView />}
        {activeTab === "focus" && <FocusView />}
        {activeTab === "exercise" && <ExerciseView />}
        {activeTab === "settings" && <SettingsView />}
      </main>

      {/* Navigation */}
      <NavTabs activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default Popup;
