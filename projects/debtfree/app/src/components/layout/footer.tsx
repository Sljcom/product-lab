import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div>
            <span className="text-lg font-bold text-emerald-600">DebtFree</span>
            <p className="mt-1 text-sm text-gray-500">
              Turn your debt into a winnable game.
            </p>
          </div>
          <nav className="flex gap-4 text-sm text-gray-500" aria-label="Footer navigation">
            <Link href="/pricing" className="hover:text-gray-900">Pricing</Link>
            <Link href="/privacy" className="hover:text-gray-900">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-900">Terms</Link>
          </nav>
        </div>
        <div className="mt-6 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} DebtFree. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
