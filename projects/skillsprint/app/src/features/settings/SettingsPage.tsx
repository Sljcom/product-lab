import { useState } from "react";
import clsx from "clsx";
import { ProfileSettings } from "./ProfileSettings";
import { PrivacySettings } from "./PrivacySettings";
import { DataExport } from "./DataExport";
import { DeleteAccount } from "./DeleteAccount";
import { SubscriptionManager } from "./SubscriptionManager";

type Tab = "profile" | "privacy" | "subscription" | "data";

const TABS: { id: Tab; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "subscription", label: "Plan" },
  { id: "privacy", label: "Privacy" },
  { id: "data", label: "Data" },
];

export function SettingsPage() {
  const [tab, setTab] = useState<Tab>("profile");

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <div className="flex gap-1 rounded-xl bg-gray-100 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={clsx(
              "flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              tab === t.id
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "profile" ? <ProfileSettings /> : null}
      {tab === "subscription" ? <SubscriptionManager /> : null}
      {tab === "privacy" ? <PrivacySettings /> : null}
      {tab === "data" ? (
        <div className="flex flex-col gap-6">
          <DataExport />
          <DeleteAccount />
        </div>
      ) : null}
    </div>
  );
}
