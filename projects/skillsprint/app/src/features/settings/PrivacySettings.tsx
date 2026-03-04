import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { getConsent, setConsent } from "@/lib/consent";
import { toast } from "@/lib/toast";

function getInitialConsent() {
  const consent = getConsent();
  return {
    functional: consent?.functional ?? false,
    analytics: consent?.analytics ?? false,
  };
}

export function PrivacySettings() {
  const initial = getInitialConsent();
  const [functional, setFunctional] = useState(initial.functional);
  const [analytics, setAnalytics] = useState(initial.analytics);

  function handleSave() {
    setConsent({ functional, analytics, marketing: false });
    toast("Cookie preferences saved", "success");
  }

  return (
    <Card>
      <h2 className="mb-4 text-lg font-bold text-gray-900">
        Cookie Preferences
      </h2>
      <div className="flex flex-col gap-4">
        <label className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-700">Essential Cookies</p>
            <p className="text-sm text-gray-400">
              Required for the app to function
            </p>
          </div>
          <input
            type="checkbox"
            checked
            disabled
            className="size-5 accent-primary-600"
          />
        </label>

        <label className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-700">Functional Cookies</p>
            <p className="text-sm text-gray-400">
              Remember your preferences
            </p>
          </div>
          <input
            type="checkbox"
            checked={functional}
            onChange={(e) => setFunctional(e.target.checked)}
            className="size-5 accent-primary-600"
          />
        </label>

        <label className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-700">Analytics Cookies</p>
            <p className="text-sm text-gray-400">
              Help us improve the app
            </p>
          </div>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(e) => setAnalytics(e.target.checked)}
            className="size-5 accent-primary-600"
          />
        </label>

        <Button onClick={handleSave} size="sm">
          Save Preferences
        </Button>
      </div>
    </Card>
  );
}
