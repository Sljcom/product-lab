import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-xs font-bold text-white">
              RF
            </div>
            <span className="text-sm font-semibold text-gray-700">ResumeForge</span>
          </div>

          <nav className="flex gap-6">
            <Link href="/pricing" className="text-sm text-gray-500 hover:text-gray-700">
              Pricing
            </Link>
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-700">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-gray-500 hover:text-gray-700">
              Terms of Service
            </Link>
          </nav>

          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} ResumeForge. All rights reserved.
          </p>
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          Your resume data is auto-deleted after 30 days of inactivity. We never use your data for AI training.
        </p>
      </div>
    </footer>
  );
}
