import { useState, useEffect } from "react";
import { Cookie } from "lucide-react";
import { hasConsented, setConsent } from "@/lib/consent";
import Button from "./Button";

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasConsented()) {
      setVisible(true);
    }
  }, []);

  function handleAccept() {
    setConsent({ functional: true, analytics: true });
    setVisible(false);
  }

  function handleReject() {
    setConsent({ functional: false, analytics: false });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 inset-x-0 z-50 border-t border-slate-800 bg-slate-900/95 backdrop-blur-sm p-4 shadow-2xl"
    >
      <div className="mx-auto max-w-5xl flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Cookie className="size-5 text-amber-500 mt-0.5 shrink-0" />
          <p className="text-sm text-slate-300">
            We use essential cookies to keep you signed in. Analytics cookies (optional) help us
            improve SoundShelf.{" "}
            <a href="/privacy" className="text-amber-400 hover:text-amber-300 underline">
              Privacy policy
            </a>
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Button variant="secondary" size="sm" onClick={handleReject}>
            Reject All
          </Button>
          <Button variant="primary" size="sm" onClick={handleAccept}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
