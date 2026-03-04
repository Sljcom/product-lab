'use client';

import { useState, useEffect } from 'react';
import Button from '@/components/ui/Button';
import { Cookie } from 'lucide-react';
import Link from 'next/link';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Small delay for better UX — don't flash on first paint
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  function accept() {
    localStorage.setItem('cookie-consent', JSON.stringify({ accepted: true, date: new Date().toISOString() }));
    setVisible(false);
    // Here you would initialize analytics after consent
  }

  function reject() {
    localStorage.setItem('cookie-consent', JSON.stringify({ accepted: false, date: new Date().toISOString() }));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="max-w-3xl mx-auto bg-white rounded-card border border-mist shadow-modal p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Cookie className="size-5 text-amber-alert shrink-0 mt-0.5" />
          <div>
            <p className="text-body text-slate-dark font-heading font-semibold mb-1">
              We use essential cookies only
            </p>
            <p className="text-sm text-storm">
              RentRadar uses only essential cookies for authentication. No tracking or advertising cookies.{' '}
              <Link href="/privacy" className="text-radar-blue hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          <Button
            variant="secondary"
            size="sm"
            onClick={reject}
            className="flex-1 sm:flex-none"
          >
            Reject
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={accept}
            className="flex-1 sm:flex-none"
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
