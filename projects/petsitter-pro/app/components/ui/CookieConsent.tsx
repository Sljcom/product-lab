"use client";

import { useEffect, useState } from "react";
import { getConsent, setConsent } from "@/lib/consent";
import Button from "./Button";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (consent === null) setVisible(true);
  }, []);

  const handleAccept = () => {
    setConsent("granted");
    setVisible(false);
  };
  const handleDecline = () => {
    setConsent("denied");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm z-50 bg-white rounded-2xl shadow-modal border border-warm-200 p-5"
    >
      <h3 className="font-bold text-sm text-warm-900 mb-1">Cookie Preferences</h3>
      <p className="text-xs text-warm-600 mb-4">
        We use cookies for essential features and, with your permission, for analytics to improve the app.{" "}
        <a href="/privacy" className="text-teal underline">Privacy Policy</a>
      </p>
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" fullWidth onClick={handleDecline}>
          Decline
        </Button>
        <Button variant="primary" size="sm" fullWidth onClick={handleAccept}>
          Accept
        </Button>
      </div>
    </div>
  );
}
