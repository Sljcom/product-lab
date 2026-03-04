"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getConsent, acceptAllConsent, rejectAllConsent } from "@/lib/consent";

export default function PrivacySettingsPage() {
  const [hasConsent, setHasConsent] = useState<boolean | null>(null);

  useEffect(() => {
    const consent = getConsent();
    setHasConsent(consent?.analytics ?? null);
  }, []);

  function handleAccept() {
    acceptAllConsent();
    setHasConsent(true);
  }

  function handleReject() {
    rejectAllConsent();
    setHasConsent(false);
  }

  return (
    <div className="max-w-lg space-y-8">
      <h2 className="text-lg font-medium text-gray-900">Privacy Settings</h2>

      {/* Cookie preferences */}
      <div className="rounded-xl border border-gray-200 p-5">
        <div className="flex items-start gap-3">
          <Shield className="h-5 w-5 text-indigo-600 mt-0.5 shrink-0" aria-hidden="true" />
          <div className="flex-1">
            <h3 className="font-medium text-gray-900 mb-1">Cookie preferences</h3>
            <p className="text-sm text-gray-600 mb-1">
              FeedVault uses <strong>only essential cookies</strong> for authentication. We have no tracking
              cookies, no analytics cookies, and no advertising cookies.
            </p>
            {hasConsent !== null && (
              <p className="text-sm text-gray-500 mb-4">
                Current preference: <strong>{hasConsent ? "Accept All" : "Reject All"}</strong>
              </p>
            )}
            <div className="flex gap-3 mt-3">
              <Button variant="secondary" size="sm" onClick={handleReject}>Reject All</Button>
              <Button variant="primary" size="sm" onClick={handleAccept}>Accept All</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Data retention */}
      <div className="rounded-xl border border-gray-200 p-5">
        <h3 className="font-medium text-gray-900 mb-2">Data retention</h3>
        <p className="text-sm text-gray-600">
          Your data is stored for as long as your account exists. When you delete your account,
          all data is permanently removed within 24 hours.
        </p>
      </div>

      {/* Privacy policy link */}
      <div className="rounded-xl border border-gray-200 p-5">
        <h3 className="font-medium text-gray-900 mb-2">Privacy policy</h3>
        <p className="text-sm text-gray-600 mb-3">
          Learn exactly what data we collect and how we use it.
        </p>
        <Link href="/privacy" target="_blank" className="text-indigo-600 hover:underline text-sm">
          Read our Privacy Policy
        </Link>
      </div>

      {/* Contact */}
      <p className="text-sm text-gray-500">
        Privacy questions?{" "}
        <a href="mailto:privacy@feedvault.app" className="text-indigo-600 hover:underline">
          privacy@feedvault.app
        </a>
      </p>
    </div>
  );
}
