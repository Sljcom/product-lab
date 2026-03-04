import Link from "next/link";
import { Logo } from "@/components/icons/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAFBFC] px-4 text-center">
      {/* Magnifying glass over blank page */}
      <svg viewBox="0 0 200 200" fill="none" className="mb-8 h-44 w-44" aria-hidden="true">
        <rect x="55" y="30" width="90" height="120" rx="8" stroke="#C7D2FE" strokeWidth="2" fill="#EEF2FF" />
        <line x1="72" y1="60" x2="128" y2="60" stroke="#E0E7FF" strokeWidth="2" strokeLinecap="round" />
        <line x1="72" y1="74" x2="118" y2="74" stroke="#E0E7FF" strokeWidth="2" strokeLinecap="round" />
        <line x1="72" y1="88" x2="108" y2="88" stroke="#E0E7FF" strokeWidth="2" strokeLinecap="round" />
        <line x1="72" y1="102" x2="98" y2="102" stroke="#E0E7FF" strokeWidth="2" strokeLinecap="round" />
        <circle cx="120" cy="120" r="28" fill="white" stroke="#A5B4FC" strokeWidth="2.5" />
        <line x1="140" y1="140" x2="162" y2="162" stroke="#A5B4FC" strokeWidth="4" strokeLinecap="round" />
        <text x="120" y="127" fontSize="20" fontFamily="system-ui" fontWeight="bold" fill="#6366F1" textAnchor="middle">?</text>
      </svg>

      <h1 className="text-2xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-2 text-gray-500">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>

      <div className="mt-8 flex items-center gap-4">
        <Link
          href="/"
          className="rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
        >
          Go Home
        </Link>
        <Link
          href="/dashboard"
          className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          Dashboard
        </Link>
      </div>

      <div className="mt-12">
        <Logo size="sm" showText />
      </div>
    </div>
  );
}
