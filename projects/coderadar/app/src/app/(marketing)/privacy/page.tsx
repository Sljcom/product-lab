import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/icons/Logo";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "CodeRadar privacy policy — how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-surface-bg">
      <nav className="sticky top-0 z-50 border-b border-surface-border bg-surface-bg/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Logo size="sm" />
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-text-primary">Privacy Policy</h1>
        <p className="mt-2 text-sm text-text-muted">
          Last updated: February 22, 2026
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-text-secondary">
          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              What We Collect
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-2">
              <li>
                <strong>GitHub account info:</strong> Username, email, and
                avatar (from OAuth sign-in)
              </li>
              <li>
                <strong>Repository metadata:</strong> Repo name, language,
                visibility (public/private)
              </li>
              <li>
                <strong>Scan results:</strong> Scores, grades, and findings from
                code analysis
              </li>
              <li>
                <strong>Payment info:</strong> Processed by Stripe — we never
                see or store your card details
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              What We Do NOT Collect or Store
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-2">
              <li>
                <strong>Your source code.</strong> We clone repos temporarily
                for analysis, then delete them immediately. Code is never
                persisted to any database or storage.
              </li>
              <li>
                <strong>Git history or commits.</strong> We use shallow clones
                (depth 1) and never access commit history.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              Cookies & Tracking
            </h2>
            <p className="mt-2">
              We use <strong>essential cookies</strong> only for authentication
              and session management. We do not use tracking cookies, analytics
              pixels, or third-party advertising trackers. If we add analytics
              in the future, we will ask for your explicit consent first.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              Data Security
            </h2>
            <p className="mt-2">
              All data is encrypted in transit (HTTPS/TLS) and at rest. We use
              Supabase with Row-Level Security policies to ensure users can only
              access their own data. GitHub OAuth tokens are encrypted in our
              database.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              Your Rights (GDPR)
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-2">
              <li>
                <strong>Access:</strong> View all your data in your dashboard
              </li>
              <li>
                <strong>Export:</strong> Download your data as JSON from Settings
                &gt; Privacy
              </li>
              <li>
                <strong>Delete:</strong> Delete your account and all associated
                data from Settings &gt; Privacy
              </li>
              <li>
                <strong>Revoke access:</strong> Disconnect GitHub from your
                GitHub settings at any time
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              Contact
            </h2>
            <p className="mt-2">
              For privacy questions, email us at{" "}
              <a
                href="mailto:privacy@coderadar.dev"
                className="text-radar-400 hover:underline"
              >
                privacy@coderadar.dev
              </a>
              .
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
