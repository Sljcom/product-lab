import { Link, Outlet } from "react-router-dom";
import { Swords } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/button";

function MarketingLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-surface-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to={ROUTES.landing} className="flex items-center gap-2">
            <Swords className="size-7 text-brand-600" />
            <span className="text-xl font-bold text-surface-900">
              DraftTable
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link to={ROUTES.login}>
              <Button variant="ghost" size="sm">
                Log in
              </Button>
            </Link>
            <Link to={ROUTES.signup}>
              <Button variant="primary" size="sm">
                Try Free
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-200 bg-surface-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
            {/* Brand */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Swords className="size-5 text-brand-600" />
                <span className="font-bold text-surface-900">DraftTable</span>
              </div>
              <p className="max-w-xs text-sm text-surface-500">
                AI-powered tabletop RPG companion. Cut your DM prep time from
                hours to minutes.
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-12">
              <div>
                <h4 className="mb-3 text-sm font-semibold text-surface-700">
                  Product
                </h4>
                <ul className="space-y-2 text-sm text-surface-500">
                  <li>
                    <Link
                      to="/pricing"
                      className="transition-colors hover:text-surface-700"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={ROUTES.signup}
                      className="transition-colors hover:text-surface-700"
                    >
                      Get Started
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="mb-3 text-sm font-semibold text-surface-700">
                  Legal
                </h4>
                <ul className="space-y-2 text-sm text-surface-500">
                  <li>
                    <Link
                      to={ROUTES.privacy}
                      className="transition-colors hover:text-surface-700"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terms"
                      className="transition-colors hover:text-surface-700"
                    >
                      Terms of Service
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-surface-200 pt-6 text-center text-xs text-surface-400">
            &copy; {new Date().getFullYear()} DraftTable. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export { MarketingLayout };
export default MarketingLayout;
