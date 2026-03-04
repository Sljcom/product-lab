import Link from "next/link";
import Logo from "@/components/illustrations/Logo";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-warm-200 py-10 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <nav className="flex gap-6 text-sm text-warm-600" aria-label="Footer navigation">
            <Link href="/privacy" className="hover:text-warm-900 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-warm-900 transition-colors">Terms</Link>
          </nav>
          <p className="text-sm text-warm-400">
            &copy; {new Date().getFullYear()} PetSitter Pro
          </p>
        </div>
      </div>
    </footer>
  );
}
