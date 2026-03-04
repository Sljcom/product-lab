import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "ShipSafe terms of service.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-navy">Terms of Service</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: February 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="text-lg font-semibold text-navy">
            1. Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing or using ShipSafe, you agree to be bound by these Terms
            of Service. If you do not agree, please do not use the service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">
            2. Description of Service
          </h2>
          <p className="mt-2">
            ShipSafe provides automated static security analysis of source code.
            The service scans code for common security vulnerabilities and
            provides plain-English reports with fix suggestions. ShipSafe is a
            tool to assist in identifying potential security issues and does not
            guarantee complete security coverage.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">3. User Accounts</h2>
          <p className="mt-2">
            You may use the basic scanning feature without an account. To access
            scan history, advanced features, and paid plans, you must create an
            account with a valid email address. You are responsible for
            maintaining the security of your account credentials.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">4. Your Code</h2>
          <p className="mt-2">
            You retain all rights to your source code. ShipSafe does not claim
            ownership of any code you submit for scanning. Source code is
            analyzed in memory and immediately discarded — it is never stored,
            logged, or transmitted to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">5. Acceptable Use</h2>
          <p className="mt-2">You agree not to:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Use the service to scan code you do not have rights to</li>
            <li>Attempt to reverse-engineer, disrupt, or overload the service</li>
            <li>Use automated scripts to submit scans beyond your plan limits</li>
            <li>Share account credentials with unauthorized users</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">
            6. Paid Subscriptions
          </h2>
          <p className="mt-2">
            Paid plans are billed monthly via Stripe. You can cancel at any time
            from your Settings page. Cancellation takes effect at the end of
            your current billing period. We do not offer refunds for partial
            billing periods.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">
            7. Limitation of Liability
          </h2>
          <p className="mt-2">
            ShipSafe is provided &quot;as is&quot; without warranties of any
            kind. We do not guarantee that our security analysis will find all
            vulnerabilities. ShipSafe should be used as one layer of your
            security strategy, not your only protection. We are not liable for
            any security breaches, data loss, or damages resulting from
            reliance on our reports.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">
            8. Changes to Terms
          </h2>
          <p className="mt-2">
            We may update these terms from time to time. We will notify you of
            significant changes via email or in-app notification. Continued use
            of the service after changes constitutes acceptance.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">9. Contact</h2>
          <p className="mt-2">
            For questions about these terms, contact{" "}
            <span className="text-indigo">legal@shipsafe.dev</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
