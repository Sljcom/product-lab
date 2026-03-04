import Link from 'next/link';
import { Mountain } from 'lucide-react';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-emerald-600">
            <Mountain className="h-6 w-6" /> DebtFree
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900">
              Pricing
            </Link>
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">
              Sign In
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>
      {children}
      <footer className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Mountain className="h-4 w-4" /> DebtFree
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="/pricing" className="hover:text-gray-700">
                Pricing
              </Link>
              <Link href="/privacy" className="hover:text-gray-700">
                Privacy
              </Link>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-gray-400 sm:text-left">
            &copy; {new Date().getFullYear()} DebtFree. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
