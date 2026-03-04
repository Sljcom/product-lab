"use client";

import { useConsent } from "@/hooks/useConsent";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function CookieConsent() {
  const { hasDecided, loaded, acceptAll, rejectAll } = useConsent();

  if (!loaded || hasDecided) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-700">
          We use cookies to improve your experience. See our{" "}
          <Link href="/privacy" className="text-indigo-600 underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={rejectAll}>
            Reject All
          </Button>
          <Button size="sm" onClick={acceptAll}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}
