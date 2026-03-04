import { useState } from "react";
import { getConsent, setConsent } from "@/lib/consent";
import { Button } from "./ui/Button";

export function CookieConsent() {
  const [visible, setVisible] = useState(() => getConsent() === null);

  if (!visible) return null;

  const handleAccept = () => {
    setConsent({ functional: true, analytics: true });
    setVisible(false);
  };

  const handleReject = () => {
    setConsent({ functional: false, analytics: false });
    setVisible(false);
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-bg-secondary border-t border-border p-4 shadow-lg">
      <div className="mx-auto max-w-4xl flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-secondary">
          We use cookies to improve your experience. You can accept or reject
          non-essential cookies.{" "}
          <a href="/privacy" className="text-accent underline">
            Privacy Policy
          </a>
        </p>
        <div className="flex gap-2 shrink-0">
          <Button variant="secondary" size="sm" onClick={handleReject}>
            Reject All
          </Button>
          <Button variant="primary" size="sm" onClick={handleAccept}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}
