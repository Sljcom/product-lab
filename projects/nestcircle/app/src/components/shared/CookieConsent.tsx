"use client";

import { useState, useEffect } from "react";
import { getConsent, setConsent } from "@/lib/consent";
import Button from "@/components/ui/Button";

function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) setShow(true);
  }, []);

  function handleAcceptAll() {
    setConsent({ functional: true, analytics: true, marketing: false });
    setShow(false);
  }

  function handleRejectAll() {
    setConsent({ functional: true, analytics: false, marketing: false });
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-700">
          We use cookies to improve your experience. You can accept all or reject non-essential cookies.
          See our{" "}
          <a href="/privacy" className="font-medium text-amber-700 underline">
            Privacy Policy
          </a>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <Button variant="secondary" size="sm" onClick={handleRejectAll}>
            Reject All
          </Button>
          <Button size="sm" onClick={handleAcceptAll}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
