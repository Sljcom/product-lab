import Link from "next/link";
import Logo from "@/components/illustrations/Logo";
import Button from "@/components/ui/Button";

export default function MarketingHeader() {
  return (
    <header className="bg-white border-b border-warm-200 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" aria-label="PetSitter Pro home">
          <Logo size="md" />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-warm-600" aria-label="Marketing navigation">
          <Link href="/#features" className="hover:text-warm-900 transition-colors">Features</Link>
          <Link href="/#pricing" className="hover:text-warm-900 transition-colors">Pricing</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-warm-600 hover:text-warm-900 transition-colors hidden sm:block">
            Sign in
          </Link>
          <Link href="/signup" className="inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-150 bg-teal text-white hover:bg-teal-dark shadow-sm text-sm px-4 py-2">Get started free</Link>
        </div>
      </div>
    </header>
  );
}
