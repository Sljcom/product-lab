import type { Metadata } from "next";
import { MarketingNav } from "@/components/layout/MarketingNav";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "ShipLog privacy policy — how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <>
      <MarketingNav />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Last updated: February 17, 2026
        </p>

        <div className="prose prose-slate mt-8 dark:prose-invert max-w-none">
          <h2>What We Collect</h2>
          <p>
            ShipLog collects only the minimum data necessary to provide our
            service:
          </p>
          <ul>
            <li>
              <strong>GitHub account information:</strong> Username, email
              address, and avatar URL — obtained during GitHub OAuth login.
            </li>
            <li>
              <strong>Repository data:</strong> Commit messages, PR titles and
              descriptions, tags, and branch names — read-only access to
              repositories you explicitly connect.
            </li>
            <li>
              <strong>Usage data:</strong> Changelog page view counts
              (aggregated, not individually identifiable).
            </li>
            <li>
              <strong>Payment information:</strong> Processed by Stripe. We
              never see or store your credit card number.
            </li>
          </ul>

          <h2>What We Do NOT Collect</h2>
          <ul>
            <li>We do not read your source code — only commit metadata and PR text.</li>
            <li>We do not use tracking cookies or third-party analytics by default.</li>
            <li>We do not sell, rent, or share your data with third parties.</li>
            <li>We do not store repository data beyond what is needed for changelog generation.</li>
          </ul>

          <h2>Cookies</h2>
          <p>
            ShipLog uses only <strong>essential cookies</strong> for
            authentication and session management. No tracking or marketing
            cookies are set without your explicit consent via our cookie consent
            banner.
          </p>

          <h2>Data Storage & Security</h2>
          <p>
            Your data is stored in Supabase (PostgreSQL) with encryption at
            rest and in transit (TLS/HTTPS). GitHub OAuth tokens are encrypted.
            All API communication uses HTTPS.
          </p>

          <h2>Your Rights (GDPR)</h2>
          <p>You have the right to:</p>
          <ul>
            <li>
              <strong>Access:</strong> View all data we hold about you in your
              account settings.
            </li>
            <li>
              <strong>Export:</strong> Download all your data in JSON format from
              your account settings.
            </li>
            <li>
              <strong>Delete:</strong> Permanently delete your account and all
              associated data from your account settings.
            </li>
            <li>
              <strong>Withdraw consent:</strong> Change your cookie preferences
              at any time via the cookie settings link in the footer.
            </li>
          </ul>

          <h2>Data Retention</h2>
          <p>
            Account data is retained while your account is active. Published
            changelogs remain on public pages until you unpublish or delete
            them. When you delete your account, all data is permanently removed
            within 30 days.
          </p>

          <h2>Third-Party Services</h2>
          <ul>
            <li>
              <strong>GitHub:</strong> OAuth authentication and repository data
              access.
            </li>
            <li>
              <strong>Supabase:</strong> Database and authentication hosting.
            </li>
            <li>
              <strong>Stripe:</strong> Payment processing.
            </li>
            <li>
              <strong>Vercel:</strong> Application hosting.
            </li>
            <li>
              <strong>Anthropic (Claude):</strong> AI text generation for
              changelog entries — commit data is sent to the API but not
              stored by Anthropic.
            </li>
          </ul>

          <h2>Contact</h2>
          <p>
            For privacy questions or data requests, email us at{" "}
            <strong>privacy@shiplog.dev</strong>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
