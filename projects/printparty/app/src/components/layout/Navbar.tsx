import Link from "next/link";
import { PrintPartyLogo } from "@/components/illustrations/Logo";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-stone-100 bg-brand-ivory/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="PrintParty home">
          <PrintPartyLogo size="md" variant="full" />
        </Link>

        <div className="hidden items-center gap-6 sm:flex">
          <Link
            href="/create/bingo"
            className="text-sm font-medium text-stone-600 hover:text-brand-coral transition-colors"
          >
            Bingo Cards
          </Link>
          <Link
            href="/create/wordsearch"
            className="text-sm font-medium text-stone-600 hover:text-brand-coral transition-colors"
          >
            Word Searches
          </Link>
        </div>

        <Link
          href="/create/bingo"
          className="inline-flex items-center justify-center rounded-xl bg-brand-coral px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-brand-coral-dark active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-coral focus-visible:ring-offset-2"
        >
          Make Printables
        </Link>
      </div>
    </nav>
  );
}
