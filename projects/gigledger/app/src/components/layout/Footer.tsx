import Link from "next/link";
import { LogoWordmark } from "@/components/illustrations/Logo";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <LogoWordmark />
          <nav className="flex items-center gap-6" aria-label="Footer navigation">
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-sage transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-gray-500 hover:text-sage transition-colors">
              Terms
            </Link>
          </nav>
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} GigLedger. Your income, clearly.
          </p>
        </div>
      </div>
    </footer>
  );
}
