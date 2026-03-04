import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/icons/Logo";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "CodeRadar terms of service.",
};

export default function TermsPage() {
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
        <h1 className="text-3xl font-bold text-text-primary">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          Last updated: February 22, 2026
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-text-secondary">
          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              Service Description
            </h2>
            <p className="mt-2">
              CodeRadar provides automated code analysis and health scoring for
              GitHub repositories. We translate technical findings into
              plain-English business risk assessments.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              Your Responsibilities
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-2">
              <li>You must have authorization to scan any repository you connect</li>
              <li>You are responsible for acting on scan findings</li>
              <li>You must not use the service to scan repositories you do not own or have permission to analyze</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              Limitations
            </h2>
            <p className="mt-2">
              CodeRadar is an automated analysis tool. Scan results are
              informational and should not be considered a comprehensive security
              audit. We recommend supplementing CodeRadar with professional
              security assessments for critical applications.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              Billing & Refunds
            </h2>
            <p className="mt-2">
              Paid plans are billed monthly. You can cancel at any time and
              retain access until the end of your billing period. Refunds are
              available within 14 days of initial purchase.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary">
              Contact
            </h2>
            <p className="mt-2">
              For questions about these terms, contact{" "}
              <a
                href="mailto:legal@coderadar.dev"
                className="text-radar-400 hover:underline"
              >
                legal@coderadar.dev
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
