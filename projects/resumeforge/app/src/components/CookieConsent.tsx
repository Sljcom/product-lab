"use client";

import { useConsent } from "@/hooks/useConsent";
import Button from "@/components/ui/Button";

export default function CookieConsent() {
  const { showBanner, acceptAll, rejectAll } = useConsent();

  if (!showBanner) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-700">
          We use cookies to improve your experience. You can accept all or reject non-essential
          cookies. See our{" "}
          <a href="/privacy" className="text-primary underline">
            Privacy Policy
          </a>{" "}
          for details.
        </p>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" onClick={rejectAll}>
            Reject All
          </Button>
          <Button variant="primary" size="sm" onClick={acceptAll}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}
