import Link from "next/link";
import { LogoWithText } from "@/components/illustrations/Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link href="/feed" className="text-sm text-gray-600 hover:text-gray-900">Feed</Link></li>
              <li><Link href="/bookmarks" className="text-sm text-gray-600 hover:text-gray-900">Bookmarks</Link></li>
              <li><Link href="/read-later" className="text-sm text-gray-600 hover:text-gray-900">Read Later</Link></li>
              <li><Link href="/collections" className="text-sm text-gray-600 hover:text-gray-900">Collections</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</Link></li>
              <li><Link href="/privacy" className="text-sm text-gray-600 hover:text-gray-900">Privacy</Link></li>
              <li><Link href="/terms" className="text-sm text-gray-600 hover:text-gray-900">Terms</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Account</h3>
            <ul className="space-y-2">
              <li><Link href="/signup" className="text-sm text-gray-600 hover:text-gray-900">Sign Up</Link></li>
              <li><Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">Log In</Link></li>
            </ul>
          </div>

          {/* Tagline */}
          <div>
            <LogoWithText size={24} className="mb-3" />
            <p className="text-xs text-gray-500 leading-relaxed">
              Your content, your rules. A private hub for RSS feeds, bookmarks, and reading.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 pt-8">
          <p className="text-xs text-gray-400 text-center">
            &copy; {currentYear} FeedVault. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
