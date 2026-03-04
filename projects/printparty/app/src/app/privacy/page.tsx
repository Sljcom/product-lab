import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PrintParty collects, uses, and protects your data.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="py-16">
        <Container className="max-w-3xl">
          <h1 className="font-heading font-bold text-3xl text-brand-charcoal mb-2">
            Privacy Policy
          </h1>
          <p className="text-stone-500 font-sans text-sm mb-10">
            Last updated: February 2026
          </p>

          <div className="prose prose-stone max-w-none space-y-8 font-sans">
            <section>
              <h2 className="font-heading font-semibold text-xl text-brand-charcoal mb-3">
                What we collect
              </h2>
              <p className="text-stone-600 leading-relaxed text-sm">
                We collect only what&apos;s necessary to provide the service:
              </p>
              <ul className="mt-2 space-y-1 text-sm text-stone-600 list-disc list-inside">
                <li>Email address (optional — only if you create an account)</li>
                <li>Anonymous usage count stored in your browser (localStorage)</li>
                <li>Saved word lists (only if you&apos;re signed in)</li>
                <li>Cookie consent preference</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-brand-charcoal mb-3">
                How we use your data
              </h2>
              <ul className="space-y-1 text-sm text-stone-600 list-disc list-inside">
                <li>To provide and improve the printable generator service</li>
                <li>To enforce free tier limits (counted in your browser, not our servers)</li>
                <li>To send important account notifications (if you have an account)</li>
                <li>We never sell your data to third parties</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-brand-charcoal mb-3">
                Cookies &amp; analytics
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                We use essential cookies for authentication (if signed in). We use
                privacy-first analytics (Plausible) that collects no personal data and
                sets no cookies. You can opt out of analytics via the cookie consent banner.
                We never use tracking cookies, advertising cookies, or third-party trackers.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-brand-charcoal mb-3">
                Your rights
              </h2>
              <ul className="space-y-1 text-sm text-stone-600 list-disc list-inside">
                <li>Access your data at any time via your account settings</li>
                <li>Export your saved word lists as a JSON file</li>
                <li>Delete your account and all associated data from account settings</li>
                <li>Contact us at privacy@printparty.app for any privacy questions</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-brand-charcoal mb-3">
                Data retention
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                Account data is retained for as long as your account is active. You can
                delete your account at any time, which permanently removes all data.
                Anonymous usage counts in localStorage are cleared when you clear your
                browser storage. We do not retain server logs beyond 30 days.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-brand-charcoal mb-3">
                Third-party services
              </h2>
              <ul className="space-y-1 text-sm text-stone-600 list-disc list-inside">
                <li><strong>Supabase</strong> — database and authentication (EU-hosted option available)</li>
                <li><strong>Stripe</strong> — payment processing (we never see your card details)</li>
                <li><strong>Vercel</strong> — hosting (EU region available)</li>
                <li><strong>Plausible</strong> — privacy-first analytics (no cookies, no personal data)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-brand-charcoal mb-3">
                Contact
              </h2>
              <p className="text-stone-600 text-sm">
                For privacy questions, email us at{" "}
                <a href="mailto:privacy@printparty.app" className="text-brand-coral hover:underline">
                  privacy@printparty.app
                </a>
              </p>
            </section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
