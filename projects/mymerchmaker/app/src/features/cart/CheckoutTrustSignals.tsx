"use client";

import { Shield, Lock, RotateCcw, Truck } from "lucide-react";

// Minimal inline SVG payment brand logos — clean monochrome style
function VisaLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 16" fill="none" aria-hidden="true">
      <path
        d="M19.2 1.6l-3.6 12.8h-2.9L16.3 1.6h2.9zm12.5 8.3l1.5-4.2.9 4.2h-2.4zm3.2 4.5h2.7L35.2 1.6h-2.4c-.5 0-1 .3-1.2.8l-4.2 11.9h2.9l.6-1.6h3.6l.4 1.6zm-7.8-4.2c0-3.4-4.7-3.6-4.7-5.1 0-.5.5-.9 1.4-.9.8 0 1.5.2 2 .5l.4-1.7c-.6-.2-1.4-.4-2.3-.4-2.4 0-4.1 1.3-4.1 3.1 0 2.2 3 2.4 3 3.7 0 .7-.6 1.1-1.6 1.1-1 0-1.8-.3-2.3-.6l-.4 1.8c.6.3 1.5.5 2.6.5 2.6 0 4-1.3 4-3zm-16.6 0L8 1.6H5.4L2 11.4l-1-5.3C.8 5 0 4.5 0 4.5h4.7l.5-1.6-.3-1.3h2.5L10.5 10.2z"
        fill="currentColor"
      />
    </svg>
  );
}

function MastercardLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 24" fill="none" aria-hidden="true">
      <circle cx="15" cy="12" r="10" fill="#EB001B" opacity="0.8" />
      <circle cx="25" cy="12" r="10" fill="#F79E1B" opacity="0.8" />
      <path
        d="M20 4.6a9.97 9.97 0 0 1 3.7 7.4A9.97 9.97 0 0 1 20 19.4a9.97 9.97 0 0 1-3.7-7.4A9.97 9.97 0 0 1 20 4.6z"
        fill="#FF5F00"
        opacity="0.9"
      />
    </svg>
  );
}

function AmexLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 24" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="39" height="23" rx="3.5" stroke="currentColor" strokeWidth="1" fill="none" />
      <text
        x="20"
        y="14"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        fill="currentColor"
        letterSpacing="0.5"
      >
        AMEX
      </text>
    </svg>
  );
}

function ApplePayLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 24" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="39" height="23" rx="3.5" stroke="currentColor" strokeWidth="1" fill="none" />
      <path
        d="M12.3 8.5c-.4.5-1 .8-1.6.8-.1-.6.2-1.3.6-1.7.4-.5 1-.8 1.5-.8.1.6-.2 1.3-.5 1.7zm.5.9c-.9-.1-1.6.5-2 .5s-1-.5-1.7-.4c-.9 0-1.7.5-2.1 1.3-.9 1.6-.2 3.9.7 5.2.4.6.9 1.3 1.6 1.3.6 0 .9-.4 1.6-.4.7 0 1 .4 1.6.4.7 0 1.1-.6 1.5-1.3.5-.7.7-1.4.7-1.4-.6-.3-1.1-1-1.1-2 0-.8.4-1.5 1-2-.6-.7-1.4-1.1-1.8-1.2z"
        fill="currentColor"
      />
      <text
        x="24"
        y="14.5"
        fontSize="7"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
        fill="currentColor"
      >
        Pay
      </text>
    </svg>
  );
}

function GooglePayLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 24" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="39" height="23" rx="3.5" stroke="currentColor" strokeWidth="1" fill="none" />
      <text
        x="20"
        y="14.5"
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
        fill="currentColor"
        letterSpacing="0.3"
      >
        G Pay
      </text>
    </svg>
  );
}

interface TrustBadgeProps {
  icon: React.ReactNode;
  label: string;
}

function TrustBadge({ icon, label }: TrustBadgeProps) {
  return (
    <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
      {icon}
      <span className="text-[11px] font-medium leading-tight">{label}</span>
    </div>
  );
}

export function CheckoutTrustSignals() {
  return (
    <div className="mt-5 space-y-4">
      {/* Trust badges row */}
      <div className="grid grid-cols-2 gap-2.5">
        <TrustBadge
          icon={<Lock className="h-3.5 w-3.5 shrink-0 text-green-500" />}
          label="SSL encrypted"
        />
        <TrustBadge
          icon={<Shield className="h-3.5 w-3.5 shrink-0 text-brand-500" />}
          label="Secure checkout"
        />
        <TrustBadge
          icon={<RotateCcw className="h-3.5 w-3.5 shrink-0 text-amber-500" />}
          label="Satisfaction guarantee"
        />
        <TrustBadge
          icon={<Truck className="h-3.5 w-3.5 shrink-0 text-accent-500" />}
          label="Worldwide shipping"
        />
      </div>

      {/* Payment methods */}
      <div className="border-t border-gray-200 pt-3 dark:border-gray-700">
        <p className="mb-2 text-center text-[10px] font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
          Accepted payment methods
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="flex h-7 w-11 items-center justify-center rounded border border-gray-200 bg-white px-1 dark:border-gray-600 dark:bg-gray-700">
            <MastercardLogo className="h-5 w-8" />
          </div>
          <div className="flex h-7 w-11 items-center justify-center rounded border border-gray-200 bg-white px-1 text-[#1A1F71] dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300">
            <VisaLogo className="h-3 w-8" />
          </div>
          <div className="flex h-7 w-11 items-center justify-center rounded border border-gray-200 bg-white px-1 text-gray-600 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300">
            <AmexLogo className="h-5 w-8" />
          </div>
          <div className="flex h-7 w-11 items-center justify-center rounded border border-gray-200 bg-white px-1 text-gray-700 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300">
            <ApplePayLogo className="h-5 w-8" />
          </div>
          <div className="flex h-7 w-11 items-center justify-center rounded border border-gray-200 bg-white px-1 text-gray-700 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300">
            <GooglePayLogo className="h-5 w-8" />
          </div>
        </div>
      </div>
    </div>
  );
}
