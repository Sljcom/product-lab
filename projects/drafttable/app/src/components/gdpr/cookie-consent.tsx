import { useState } from "react";
import { getConsent, setConsent } from "@/lib/consent";
import { Button } from "@/components/ui/button";

function CookieConsent() {
  const [visible, setVisible] = useState(() => !getConsent());

  function handleAcceptAll() {
    setConsent({ functional: true, analytics: true, marketing: false });
    setVisible(false);
  }

  function handleRejectAll() {
    setConsent({ functional: false, analytics: false, marketing: false });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-surface-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-surface-600">
          We use cookies to improve your experience. Essential cookies are
          always active. You can accept or reject optional cookies.{" "}
          <a href="/privacy" className="text-brand-600 underline">
            Privacy Policy
          </a>
        </p>
        <div className="flex shrink-0 gap-2">
          <Button variant="secondary" size="sm" onClick={handleRejectAll}>
            Reject All
          </Button>
          <Button variant="primary" size="sm" onClick={handleAcceptAll}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}

export { CookieConsent };
