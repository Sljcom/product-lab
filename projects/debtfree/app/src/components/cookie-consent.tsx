"use client";

import { useState, useCallback } from 'react';
import { getConsent, setConsent } from '@/lib/consent';
import { Button } from '@/components/ui/button';

export function CookieConsent() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !getConsent();
  });

  const handleDismiss = useCallback(() => setVisible(false), []);

  function handleAccept() {
    setConsent({ functional: true, analytics: true, marketing: false });
    handleDismiss();
  }

  function handleReject() {
    setConsent({ functional: true, analytics: false, marketing: false });
    handleDismiss();
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] border-t border-slate-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          We use essential cookies to make DebtFree work. We&apos;d like to use analytics cookies to improve the experience.
        </p>
        <div className="flex shrink-0 gap-2">
          <Button size="sm" variant="outline" onClick={handleReject}>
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
