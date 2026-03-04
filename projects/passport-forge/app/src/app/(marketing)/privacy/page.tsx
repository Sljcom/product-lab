import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl text-ink mb-8">Privacy Policy</h1>
      <div className="prose prose-slate max-w-none space-y-6 text-charcoal text-sm leading-relaxed">
        <p>Last updated: February 22, 2026</p>

        <h2 className="font-serif text-xl text-ink mt-8">1. What We Collect</h2>
        <p>
          PassportForge collects only the data necessary to provide our service:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Account information (email, name, brand name)</li>
          <li>Product data you enter (materials, photos, descriptions)</li>
          <li>Basic scan analytics (country-level, timestamp, device type) for passport pages</li>
        </ul>
        <p>We do not sell your data. We do not share your data with advertisers.</p>

        <h2 className="font-serif text-xl text-ink mt-8">2. How We Use Your Data</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>To provide and operate the PassportForge service</li>
          <li>To generate your product passport pages and QR codes</li>
          <li>To provide scan analytics on your passport pages</li>
          <li>To send you account-related emails (password resets, billing)</li>
        </ul>

        <h2 className="font-serif text-xl text-ink mt-8">3. Cookies & Storage</h2>
        <p>
          We use essential cookies for authentication and session management. Analytics
          cookies are only set after you explicitly consent via our cookie banner.
          Functional storage (theme preferences, form state) uses localStorage and does
          not require consent.
        </p>

        <h2 className="font-serif text-xl text-ink mt-8">4. Your Rights (GDPR)</h2>
        <p>You have the right to:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Access</strong> your data — available via Settings &gt; Export Data</li>
          <li><strong>Delete</strong> your data — available via Settings &gt; Delete Account</li>
          <li><strong>Rectify</strong> your data — edit your profile and products at any time</li>
          <li><strong>Restrict</strong> processing — revoke cookie consent at any time</li>
          <li><strong>Port</strong> your data — export as JSON from Settings</li>
        </ul>

        <h2 className="font-serif text-xl text-ink mt-8">5. Data Storage</h2>
        <p>
          Your data is stored securely on Supabase (PostgreSQL) with row-level security.
          Product photos are stored in encrypted cloud storage. All data is transmitted
          over HTTPS.
        </p>

        <h2 className="font-serif text-xl text-ink mt-8">6. Data Retention</h2>
        <p>
          We retain your data as long as your account is active. When you delete your
          account, all data is permanently removed within 30 days. Scan analytics are
          anonymized after 24 months.
        </p>

        <h2 className="font-serif text-xl text-ink mt-8">7. Third-Party Services</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Supabase</strong> — database, authentication, file storage</li>
          <li><strong>Stripe</strong> — payment processing (if you subscribe to a paid plan)</li>
          <li><strong>Vercel</strong> — hosting and CDN</li>
        </ul>

        <h2 className="font-serif text-xl text-ink mt-8">8. Contact</h2>
        <p>
          For privacy questions or to exercise your rights, email:{" "}
          <a href="mailto:privacy@passportforge.com" className="text-forge-blue hover:underline">
            privacy@passportforge.com
          </a>
        </p>
      </div>
    </div>
  );
}
