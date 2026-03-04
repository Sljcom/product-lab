import { useState } from "react";
import clsx from "clsx";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getConsent, setConsent } from "@/lib/consent";

interface CookieToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}

function CookieToggle({
  label,
  description,
  checked,
  onChange,
}: CookieToggleProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-medium text-surface-900">{label}</p>
        <p className="text-sm text-surface-500">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={clsx(
          "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
          checked ? "bg-brand-600" : "bg-surface-300"
        )}
      >
        <span
          className={clsx(
            "inline-block size-4 transform rounded-full bg-white transition-transform",
            checked ? "translate-x-6" : "translate-x-1"
          )}
        />
      </button>
    </div>
  );
}

function PrivacySettings() {
  const [consent, setConsentState] = useState(getConsent);

  const handleUpdate = (
    key: "functional" | "analytics" | "marketing",
    value: boolean
  ) => {
    const updated = {
      functional: consent?.functional ?? false,
      analytics: consent?.analytics ?? false,
      marketing: consent?.marketing ?? false,
      [key]: value,
    };
    setConsent(updated);
    setConsentState(getConsent());
  };

  return (
    <Card padding="lg">
      <h2 className="mb-4 text-lg font-semibold text-surface-900">
        Cookie Preferences
      </h2>
      <p className="mb-4 text-sm text-surface-500">
        Manage your cookie and tracking preferences. Changes take effect
        immediately.
      </p>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-surface-900">Essential Cookies</p>
            <p className="text-sm text-surface-500">
              Required for the app to function. Always on.
            </p>
          </div>
          <Badge variant="success">Always On</Badge>
        </div>

        <CookieToggle
          label="Functional Cookies"
          description="Remember your preferences and settings."
          checked={consent?.functional ?? false}
          onChange={(v) => handleUpdate("functional", v)}
        />

        <CookieToggle
          label="Analytics Cookies"
          description="Help us understand how you use the app."
          checked={consent?.analytics ?? false}
          onChange={(v) => handleUpdate("analytics", v)}
        />

        <CookieToggle
          label="Marketing Cookies"
          description="Used to show relevant promotions."
          checked={consent?.marketing ?? false}
          onChange={(v) => handleUpdate("marketing", v)}
        />
      </div>
    </Card>
  );
}

export default PrivacySettings;
