import Link from "next/link";
import { LogoWordmark } from "@/components/illustrations/Logo";

export function MarketingHeader() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" aria-label="GigLedger home">
          <LogoWordmark />
        </Link>
        <nav className="hidden md:flex items-center gap-6" aria-label="Marketing navigation">
          <Link href="/#features" className="text-sm font-medium text-gray-700 hover:text-sage transition-colors">
            Features
          </Link>
          <Link href="/#pricing" className="text-sm font-medium text-gray-700 hover:text-sage transition-colors">
            Pricing
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-700 hover:text-sage transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="text-sm font-medium bg-sage text-white px-4 py-2 rounded-lg hover:bg-sage-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
          >
            Get started free
          </Link>
        </div>
      </div>
    </header>
  );
}
