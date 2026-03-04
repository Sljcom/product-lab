import { useState, useEffect } from "react";
import { Cookie } from "lucide-react";
import { hasConsented, setConsent } from "@/lib/consent";
import Button from "./Button";

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasConsented()) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    setConsent("accepted");
    setVisible(false);
  };

  const handleReject = () => {
    setConsent("rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="mx-auto max-w-3xl rounded-xl border border-aged bg-cream shadow-elevated p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Cookie className="h-6 w-6 text-amber-story shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm text-inkwell font-sans">
            <strong className="font-semibold">Cookie notice:</strong> We use
            essential cookies for authentication. We do not track you or sell
            your data.{" "}
            <a href="/privacy" className="text-amber-story underline hover:text-amber-deep">
              Privacy policy
            </a>
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Button variant="secondary" size="sm" onClick={handleReject}>
            Reject
          </Button>
          <Button variant="primary" size="sm" onClick={handleAccept}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
