import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "GigLedger privacy policy — what we collect and why.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-gray-500 mb-10 text-sm">Last updated: February 2026</p>

      <div className="prose prose-sm max-w-none space-y-8 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">What we collect</h2>
          <p>GigLedger collects only what is necessary to provide the service:</p>
          <ul className="list-disc list-inside space-y-1 mt-2 text-gray-600">
            <li>Email address (for account creation and reminders)</li>
            <li>Income, expense, and mileage data you enter</li>
            <li>Tax profile information (filing status, W-2 income estimate, state)</li>
            <li>Usage data (page views) — only if you consent to analytics cookies</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">How we use your data</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>To provide income tracking and tax estimation features</li>
            <li>To send quarterly tax deadline reminders (if enabled)</li>
            <li>To process payments via Stripe</li>
            <li>We do not sell your data to any third party — ever</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Cookies</h2>
          <p>We use essential cookies for authentication (required for the service) and optional analytics cookies (require your consent). You can reject analytics cookies at any time — the service works fully without them.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Your rights (GDPR)</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li><strong>Access:</strong> Download all your data via Settings &rarr; Data Export</li>
            <li><strong>Deletion:</strong> Delete your account and all data via Settings &rarr; Delete Account</li>
            <li><strong>Portability:</strong> Export your data as JSON at any time</li>
            <li><strong>Consent:</strong> Withdraw analytics consent at any time via the cookie banner</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Data retention</h2>
          <p>We retain your account data for as long as your account is active. When you delete your account, all personal data is permanently deleted within 30 days.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Security</h2>
          <p>All data is encrypted in transit (HTTPS/TLS). Your financial data is stored in Supabase with Row-Level Security — only your account can access your data. Passwords are hashed using bcrypt via Supabase Auth.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Contact</h2>
          <p>Questions? Email <a href="mailto:privacy@gigledger.com" className="text-sage underline">privacy@gigledger.com</a></p>
        </section>
      </div>
    </div>
  );
}
