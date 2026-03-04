"use client";

import { type ReactNode } from "react";
import { ToastContainer } from "@/components/ui/toast";
import { CookieConsent } from "@/components/cookie-consent";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <>
      {children}
      <ToastContainer />
      <CookieConsent />
    </>
  );
}
