import Link from "next/link";
import Logo from "@/components/icons/Logo";

function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo size="sm" />
            <p className="mt-3 text-sm text-text-muted">
              Credit score for your codebase. Know your code health in plain
              English.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-primary">Product</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-text-muted transition-colors hover:text-text-secondary"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/demo"
                  className="text-sm text-text-muted transition-colors hover:text-text-secondary"
                >
                  Demo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-primary">Legal</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-text-muted transition-colors hover:text-text-secondary"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-text-muted transition-colors hover:text-text-secondary"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-primary">Support</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="mailto:support@coderadar.dev"
                  className="text-sm text-text-muted transition-colors hover:text-text-secondary"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-surface-border-subtle pt-6">
          <p className="text-center text-xs text-text-muted">
            &copy; {new Date().getFullYear()} CodeRadar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
