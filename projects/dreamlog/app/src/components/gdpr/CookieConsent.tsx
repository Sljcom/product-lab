import { useState, useEffect } from "react";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";

const CONSENT_KEY = "dreamlog-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      setVisible(true);
    }
  }, []);

  function handleAccept() {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ essential: true, timestamp: new Date().toISOString() })
    );
    setVisible(false);
  }

  function handleReject() {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ essential: true, timestamp: new Date().toISOString() })
    );
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-16 z-50 px-4">
      <div className="mx-auto max-w-lg rounded-2xl border border-dusk-light bg-night p-4 shadow-glow-strong">
        <div className="flex items-start gap-3">
          <Shield className="mt-0.5 size-5 shrink-0 text-lavender-light" />
          <div className="flex-1">
            <p className="text-sm text-moonlight">
              DreamLog stores all data locally on your device. We only use essential cookies for app functionality.
            </p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="secondary" onClick={handleReject}>
                Reject All
              </Button>
              <Button size="sm" onClick={handleAccept}>
                Accept
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
