import { useState } from "react";
import { Settings, User, Shield, Database } from "lucide-react";
import clsx from "clsx";
import ProfileSettings from "@/pages/settings/profile-settings";
import PrivacySettings from "@/pages/settings/privacy-settings";
import DataExport from "@/pages/settings/data-export";
import DeleteAccount from "@/pages/settings/delete-account";

/* ------------------------------------------------------------------ */
/*  Tab config                                                         */
/* ------------------------------------------------------------------ */

type SettingsTab = "profile" | "privacy" | "data";

interface TabConfig {
  key: SettingsTab;
  label: string;
  icon: typeof User;
}

const TABS: TabConfig[] = [
  { key: "profile", label: "Profile", icon: User },
  { key: "privacy", label: "Privacy", icon: Shield },
  { key: "data", label: "Data", icon: Database },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  return (
    <div className="mx-auto max-w-3xl">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-lg bg-surface-100 p-2.5">
          <Settings className="size-5 text-surface-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Settings</h1>
          <p className="text-sm text-surface-500">
            Manage your account, privacy, and data.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 rounded-lg bg-surface-100 p-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={clsx(
                "flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                activeTab === tab.key
                  ? "bg-white text-surface-900 shadow-sm"
                  : "text-surface-500 hover:text-surface-700"
              )}
            >
              <Icon className="size-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {activeTab === "profile" && <ProfileSettings />}
      {activeTab === "privacy" && <PrivacySettings />}
      {activeTab === "data" && (
        <div className="space-y-6">
          <DataExport />
          <DeleteAccount />
        </div>
      )}
    </div>
  );
}

export default SettingsPage;
