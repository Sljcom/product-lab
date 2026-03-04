"use client";

import { Button } from "@/components/ui/button";
import { getConsent, setConsent } from "@/lib/consent";
import { useEffect, useState } from "react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  function handleAcceptAll() {
    setConsent({ functional: true, analytics: true, marketing: false });
    setIsVisible(false);
  }

  function handleRejectAll() {
    setConsent({ functional: true, analytics: false, marketing: false });
    setIsVisible(false);
  }

  if (!isVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          We use cookies to improve your experience. You can accept all or reject
          non-essential cookies. See our{" "}
          <a href="/privacy" className="underline">
            privacy policy
          </a>{" "}
          for details.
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
