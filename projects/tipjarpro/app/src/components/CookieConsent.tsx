"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { hasConsentBeenSet, setConsentState } from "@/lib/consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasConsentBeenSet()) {
      setVisible(true);
    }
  }, []);

  function handleAccept() {
    setConsentState("accepted");
    setVisible(false);
  }

  function handleReject() {
    setConsentState("rejected");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-modal="false"
      className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6"
    >
      <div className="mx-auto max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-dropdown p-5">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900 mb-1">
              Cookie Preferences
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We use essential cookies to run this site and optional analytics
              cookies to understand how you use it. You can accept or reject
              non-essential cookies.{" "}
              <a href="/privacy" className="text-indigo-600 underline hover:text-indigo-700">
                Privacy Policy
              </a>
            </p>
          </div>
          <button
            onClick={handleReject}
            aria-label="Close cookie banner"
            className="text-slate-400 hover:text-slate-600 transition-colors shrink-0 mt-0.5"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex gap-3 mt-4">
          <button
            onClick={handleReject}
            className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Reject All
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
