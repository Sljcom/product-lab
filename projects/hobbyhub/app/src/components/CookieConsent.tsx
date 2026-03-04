"use client";

import { useEffect, useState } from "react";
import { hasRespondedToConsent, setConsent } from "@/lib/consent";
import { Button } from "@/components/ui/Button";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasRespondedToConsent()) {
      setVisible(true);
    }
  }, []);

  function handleAccept() {
    setConsent({ functional: true, analytics: true, marketing: false });
    setVisible(false);
  }

  function handleReject() {
    setConsent({ functional: false, analytics: false, marketing: false });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-700">
          We use essential cookies to keep you signed in. No tracking or
          advertising cookies.
        </p>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" onClick={handleReject}>
            Reject All
          </Button>
          <Button size="sm" onClick={handleAccept}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}
