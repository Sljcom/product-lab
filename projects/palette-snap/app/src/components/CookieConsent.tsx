import { useState, useEffect } from "react";
import { hasConsentDecision, setConsent } from "@/lib/consent";
import { X } from "lucide-react";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasConsentDecision()) {
      // Small delay so it doesn't flash immediately
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    setConsent(true);
    setVisible(false);
  };

  const handleReject = () => {
    setConsent(false);
    setVisible(false);
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6">
      <div className="mx-auto max-w-3xl bg-white rounded-2xl shadow-[0_8px_32px_rgba(45,27,105,0.16)] border border-fog p-5">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <p className="text-sm font-medium text-obsidian mb-1">
              We use cookies for analytics
            </p>
            <p className="text-sm text-ash leading-relaxed">
              We use privacy-friendly analytics (Plausible) to understand how
              PaletteSnap is used. Your images are{" "}
              <strong>never uploaded</strong> — all color extraction happens in
              your browser.{" "}
              <a href="/privacy" className="text-plum-700 hover:underline">
                Privacy policy
              </a>
            </p>
          </div>
          <button
            onClick={handleReject}
            className="shrink-0 rounded-lg p-1.5 text-ash hover:text-obsidian hover:bg-fog transition-colors"
            aria-label="Close without accepting"
          >
            <X size={16} />
          </button>
        </div>
        <div className="mt-4 flex gap-3">
          <button
            onClick={handleReject}
            className="flex-1 rounded-xl border border-fog bg-white py-2.5 text-sm font-medium text-obsidian hover:bg-fog transition-colors"
          >
            Reject Analytics
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 rounded-xl bg-plum-800 py-2.5 text-sm font-medium text-white hover:bg-plum-700 transition-colors"
          >
            Accept Analytics
          </button>
        </div>
      </div>
    </div>
  );
}
