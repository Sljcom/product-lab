"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { getConsent, setConsent } from "@/lib/consent";

function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) setShow(true);
  }, []);

  function handleAccept() {
    setConsent({ functional: true, analytics: true, marketing: false });
    setShow(false);
  }

  function handleReject() {
    setConsent({ functional: false, analytics: false, marketing: false });
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-600">
          We use cookies to improve your experience. You can accept all or reject
          non-essential cookies.{" "}
          <a href="/privacy" className="text-primary-600 hover:underline">
            Learn more
          </a>
        </p>
        <div className="flex gap-2 shrink-0">
          <Button variant="secondary" size="sm" onClick={handleReject}>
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

export { CookieConsent };
