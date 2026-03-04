"use client";

import toast from "react-hot-toast";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { useConsent } from "@/hooks/useConsent";

export function CookieSettings() {
  const { consent, loaded, updateConsent } = useConsent();

  if (!loaded) return null;

  function handleSave(functional: boolean, analytics: boolean, marketing: boolean) {
    updateConsent({ functional, analytics, marketing });
    toast.success("Cookie preferences saved");
  }

  return (
    <Card>
      <h2 className="text-lg font-semibold text-gray-900">Cookie Preferences</h2>
      <p className="mt-1 text-sm text-gray-500">
        Manage your cookie and tracking preferences.
      </p>
      <div className="mt-4 space-y-3">
        <Checkbox label="Essential cookies (always on)" checked disabled />
        <Checkbox
          label="Functional cookies"
          checked={consent?.functional ?? false}
          onChange={(e) =>
            handleSave(
              e.target.checked,
              consent?.analytics ?? false,
              consent?.marketing ?? false
            )
          }
        />
        <Checkbox
          label="Analytics cookies"
          checked={consent?.analytics ?? false}
          onChange={(e) =>
            handleSave(
              consent?.functional ?? false,
              e.target.checked,
              consent?.marketing ?? false
            )
          }
        />
        <Checkbox
          label="Marketing cookies"
          checked={consent?.marketing ?? false}
          onChange={(e) =>
            handleSave(
              consent?.functional ?? false,
              consent?.analytics ?? false,
              e.target.checked
            )
          }
        />
      </div>
      <div className="mt-4 flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => handleSave(false, false, false)}
        >
          Reject All
        </Button>
        <Button
          size="sm"
          onClick={() => handleSave(true, true, true)}
        >
          Accept All
        </Button>
      </div>
    </Card>
  );
}
