import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import { getConsent, setConsent } from "@/lib/consent";

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) setVisible(true);
  }, []);

  function handleAcceptAll() {
    setConsent({ functional: true, analytics: true });
    setVisible(false);
  }

  function handleRejectAll() {
    setConsent({ functional: false, analytics: false });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-700">
          We use cookies to improve your experience. You can accept all or reject
          non-essential cookies.{" "}
          <a href="/privacy" className="text-violet-600 underline">
            Learn more
          </a>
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
