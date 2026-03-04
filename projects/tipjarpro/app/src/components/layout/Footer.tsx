import Link from "next/link";
import Logo from "@/components/illustrations/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Logo className="h-7 w-auto mb-3" />
            <p className="text-sm text-slate-500">
              The creator support platform built around conversion — not charity. Goal bars, 0% fees, real analytics.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Product
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/#features" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Start for free
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Legal
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/privacy" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Account
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/login" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Create account
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} TipJar Pro. Built for creators who mean business.
          </p>
        </div>
      </div>
    </footer>
  );
}
