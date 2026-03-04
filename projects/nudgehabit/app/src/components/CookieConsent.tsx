import { useSettingsStore } from "@/stores/settingsStore";
import Button from "./Button";

function CookieConsent() {
  const { cookieConsentGiven, setCookieConsent } = useSettingsStore();

  if (cookieConsentGiven) return null;

  return (
    <div className="fixed bottom-16 inset-x-0 z-50 p-4">
      <div className="max-w-lg mx-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-4">
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
          We use essential cookies only to keep the app working. No tracking, no analytics — your privacy matters.
        </p>
        <div className="flex gap-2 justify-end">
          <a
            href="/privacy"
            className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 underline self-center mr-auto"
          >
            Privacy Policy
          </a>
          <Button size="sm" onClick={() => setCookieConsent(true)}>
            Got it
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
