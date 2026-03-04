import { useState, useEffect } from "react";
import { getConsent, setConsent } from "@/lib/consent";
import Button from "./ui/Button";

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  function handleAccept() {
    setConsent({ functional: true, analytics: true, marketing: false });
    setVisible(false);
  }

  function handleReject() {
    setConsent({ functional: false, analytics: false, marketing: false });
    setVisible(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-700">
          We use essential cookies for authentication. No tracking or marketing
          cookies are used. You can read our{" "}
          <a href="/privacy" className="text-primary-600 underline">
            privacy policy
          </a>{" "}
          for details.
        </p>
        <div className="flex gap-2">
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

export default CookieConsent;
