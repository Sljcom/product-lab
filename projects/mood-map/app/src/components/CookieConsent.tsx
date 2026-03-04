import { Shield } from "lucide-react";
import { useAppStore } from "@/store/appStore";

export function CookieConsent() {
  const { cookieConsent, setCookieConsent } = useAppStore();

  if (cookieConsent !== null) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 bg-surface border-t border-border shadow-elevated"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="mx-auto max-w-4xl px-4 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Shield size={18} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-sm text-ink-secondary leading-relaxed">
            We use essential cookies to keep you signed in.{" "}
            <a href="/privacy" className="text-accent underline hover:no-underline">
              Privacy policy
            </a>
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => setCookieConsent("rejected")}
            className="px-4 py-2 text-sm font-medium rounded border border-border text-ink-secondary hover:bg-bg transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            Reject Non-Essential
          </button>
          <button
            onClick={() => setCookieConsent("accepted")}
            className="px-4 py-2 text-sm font-medium rounded bg-accent text-white hover:bg-accent-hover transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
