import { useSettingsStore } from '@/stores/settingsStore';
import { Button } from './Button';

interface CookieConsentProps {
  onPrivacyClick?: () => void;
}

export function CookieConsent({ onPrivacyClick }: CookieConsentProps) {
  const { cookieConsent, setCookieConsent } = useSettingsStore();

  if (cookieConsent !== null) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4">
      <div className="mx-auto max-w-2xl bg-slate-deep border border-mist rounded-card shadow-card p-4">
        <p className="text-sm text-fog font-sans mb-4">
          We use essential cookies for authentication and optional analytics cookies to
          improve the experience. See our{' '}
          <button
            onClick={onPrivacyClick}
            className="text-race-gold underline underline-offset-2 hover:text-race-gold-bright transition-colors"
          >
            Privacy Policy
          </button>
          .
        </p>
        <div className="flex gap-3">
          {/* Reject must be equally prominent — GDPR */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCookieConsent('rejected')}
            className="flex-1"
          >
            Reject All
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setCookieConsent('accepted')}
            className="flex-1"
          >
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}
