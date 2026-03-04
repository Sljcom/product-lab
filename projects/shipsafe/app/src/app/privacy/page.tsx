import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "ShipSafe privacy policy — how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-navy">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: February 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="text-lg font-semibold text-navy">
            What data we collect
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Account data:</strong> Email address, display name, and
              builder tool preference (if you create an account).
            </li>
            <li>
              <strong>Scan results:</strong> Security findings, scores, and
              grades from your scans. We store the analysis results, NOT your
              source code.
            </li>
            <li>
              <strong>Usage data:</strong> Number of scans, timestamps, and
              basic analytics (only with your consent).
            </li>
            <li>
              <strong>Payment data:</strong> Processed securely by Stripe. We
              never see or store your full credit card number.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">
            What we do NOT collect
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Your source code:</strong> Code is analyzed in memory and
              immediately discarded after scanning. We never store, log, or
              transmit your source code.
            </li>
            <li>
              We do not sell, share, or trade your personal data with third
              parties for advertising purposes.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">
            How we use your data
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>To provide security scanning and reporting services</li>
            <li>To maintain your scan history and score trends</li>
            <li>To process payments and manage subscriptions</li>
            <li>
              To improve our scanning rules and service (aggregated, anonymous
              data only)
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Cookies</h2>
          <p className="mt-2">
            We use essential cookies for authentication and session management.
            Analytics cookies are only set with your explicit consent via our
            cookie banner. You can change your preferences at any time in{" "}
            <Link
              href="/dashboard/settings"
              className="text-indigo hover:underline"
            >
              Settings
            </Link>
            .
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Essential cookies:</strong> Authentication session, CSRF
              protection (always active)
            </li>
            <li>
              <strong>Functional cookies:</strong> Theme preference, cookie
              consent state (always active)
            </li>
            <li>
              <strong>Analytics cookies:</strong> Only activated with your
              explicit consent
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Your rights</h2>
          <p className="mt-2">Under GDPR and similar regulations, you have the right to:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Access your data:</strong> Export all your data as JSON
              from Settings
            </li>
            <li>
              <strong>Delete your data:</strong> Delete your account and all
              associated data from Settings
            </li>
            <li>
              <strong>Withdraw consent:</strong> Change your cookie preferences
              at any time
            </li>
            <li>
              <strong>Data portability:</strong> Export your data in a standard
              format
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Data security</h2>
          <p className="mt-2">
            All data is transmitted over HTTPS. Database access is restricted
            with row-level security policies. Sensitive fields are encrypted at
            rest. We regularly review our security practices.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Data retention</h2>
          <p className="mt-2">
            Scan results are retained for the lifetime of your account. When you
            delete your account, all associated data is permanently removed
            within 30 days. Anonymous, aggregated analytics data may be retained
            indefinitely.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Contact</h2>
          <p className="mt-2">
            For privacy-related questions, contact us at{" "}
            <span className="text-indigo">privacy@shipsafe.dev</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
