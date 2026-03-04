import Link from "next/link";
import Logo from "@/components/illustrations/Logo";

export const metadata = {
  title: "Privacy Policy — TipJar Pro",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-200 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Logo size={24} />
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-700">← Home</Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="font-display text-4xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
        <p className="text-slate-500 mb-10">Last updated: February 2026</p>

        <div className="prose prose-slate max-w-none">
          <h2>What we collect</h2>
          <p>We collect the minimum data needed to operate TipJar Pro:</p>
          <ul>
            <li><strong>Account data:</strong> Email address and password (hashed, never stored in plaintext) when you create an account.</li>
            <li><strong>Profile data:</strong> Display name, bio, category, and profile photo you provide during onboarding.</li>
            <li><strong>Payment data:</strong> We do not store card numbers. Stripe handles all payment processing. We store Stripe account IDs and subscription IDs to manage payouts.</li>
            <li><strong>Analytics data:</strong> We log page views on creator pages (timestamp, referrer) for creator analytics. We do not use third-party tracking pixels on creator pages.</li>
            <li><strong>Supporter data:</strong> When a supporter tips or subscribes, we store their name (optional) and email (required for subscriptions) to send magic links and receipts.</li>
          </ul>

          <h2>Cookies</h2>
          <p>We use essential cookies for authentication (session management). We ask for your consent before setting any non-essential cookies (analytics). You can withdraw consent at any time via the cookie preferences link in the footer.</p>

          <h2>How we use your data</h2>
          <ul>
            <li>To operate your creator page and process payments</li>
            <li>To send receipts and magic links to supporters (via Resend)</li>
            <li>To show creators their analytics (page views, conversion)</li>
            <li>We never sell your data to third parties</li>
            <li>We never use supporter data for marketing without explicit consent</li>
          </ul>

          <h2>Your rights (GDPR)</h2>
          <p>If you are in the EEA, UK, or California, you have the right to:</p>
          <ul>
            <li><strong>Access:</strong> Request a copy of your data via Settings → Privacy → Export data</li>
            <li><strong>Erasure:</strong> Delete your account via Settings → Privacy → Delete account. This permanently removes all your data.</li>
            <li><strong>Portability:</strong> Export your data as JSON at any time</li>
            <li><strong>Correction:</strong> Update your profile data at any time via Settings</li>
            <li><strong>Objection:</strong> Contact us to object to any specific processing</li>
          </ul>

          <h2>Data retention</h2>
          <p>We retain your data as long as your account is active. After account deletion, all data is permanently removed within 30 days. Anonymized, aggregated analytics data (no personally identifiable information) may be retained for product improvement.</p>

          <h2>Third-party services</h2>
          <ul>
            <li><strong>Supabase:</strong> Database and authentication (EU-hosted option available)</li>
            <li><strong>Stripe:</strong> Payment processing — governed by <a href="https://stripe.com/privacy">Stripe&apos;s privacy policy</a></li>
            <li><strong>Resend:</strong> Transactional email</li>
          </ul>

          <h2>Security</h2>
          <p>All data is encrypted in transit (TLS 1.3) and at rest. Authentication uses industry-standard bcrypt hashing. We use Row-Level Security policies in our database.</p>

          <h2>Contact</h2>
          <p>For privacy questions or GDPR requests, contact: <a href="mailto:privacy@tipjar.pro">privacy@tipjar.pro</a></p>
        </div>
      </main>

      <footer className="border-t border-slate-200 px-4 py-8 mt-12">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Logo size={20} />
          <nav className="flex gap-4" aria-label="Footer">
            <Link href="/terms" className="text-sm text-slate-500 hover:text-slate-700">Terms</Link>
            <Link href="/login" className="text-sm text-slate-500 hover:text-slate-700">Sign in</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
