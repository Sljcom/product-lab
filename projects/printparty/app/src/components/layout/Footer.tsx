import Link from 'next/link';
import { PrintPartyLogo } from '@/components/illustrations/Logo';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[var(--color-brand-ivory)]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">

          {/* Logo */}
          <Link
            href="/"
            aria-label="PrintParty home"
            className="transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-coral)] focus-visible:ring-offset-2 rounded"
          >
            <PrintPartyLogo size="sm" variant="full" />
          </Link>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex items-center gap-6 text-sm text-stone-500">
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-[var(--color-brand-coral)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-coral)] focus-visible:ring-offset-2 rounded"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[var(--color-brand-coral)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-coral)] focus-visible:ring-offset-2 rounded"
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-stone-400">
            &copy; 2026 PrintParty. Free printables for everyone.
          </p>

        </div>
      </div>
    </footer>
  );
}
