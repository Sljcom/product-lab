export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-10">Last updated: February 2026</p>

      <div className="prose prose-gray max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">What we collect</h2>
          <p className="text-gray-700 leading-relaxed">
            We collect the minimum necessary to provide the service:
          </p>
          <ul className="mt-3 space-y-1 text-gray-700 list-disc pl-5">
            <li>Email address and display name (from registration)</li>
            <li>Subscription status and billing information (via Stripe, if you subscribe)</li>
            <li>Your feeds, articles, bookmarks, collections, tags, and highlights (user-generated content you create)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">What we do NOT collect</h2>
          <ul className="mt-3 space-y-1 text-gray-700 list-disc pl-5">
            <li>Your browsing habits or history outside of FeedVault</li>
            <li>Reading speed or attention tracking</li>
            <li>IP addresses stored in our application database</li>
            <li>Device fingerprinting</li>
            <li>Location data</li>
            <li>Any data for advertising purposes</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Cookies</h2>
          <p className="text-gray-700 leading-relaxed">
            We use only essential cookies for authentication (your login session via Supabase Auth).
            We do not use tracking cookies, analytics cookies, or advertising cookies. If we ever
            add optional analytics in the future, we will ask for your explicit consent first.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Third-party services</h2>
          <ul className="mt-3 space-y-2 text-gray-700">
            <li><strong>Supabase</strong> — our database and authentication provider. Data is stored in the EU region by default.</li>
            <li><strong>Vercel</strong> — our hosting provider.</li>
            <li><strong>Stripe</strong> — payment processing. Only used if you subscribe. Stripe handles all payment data; we never see your card numbers.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Your rights (GDPR)</h2>
          <p className="text-gray-700 leading-relaxed">Under GDPR, you have the right to:</p>
          <ul className="mt-3 space-y-1 text-gray-700 list-disc pl-5">
            <li><strong>Access</strong> — request a copy of all data we hold about you</li>
            <li><strong>Rectification</strong> — correct inaccurate data</li>
            <li><strong>Erasure</strong> — request deletion of your account and all associated data</li>
            <li><strong>Data portability</strong> — export your data in a machine-readable format</li>
            <li><strong>Restrict processing</strong> — limit how we use your data</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Deleting your account</h2>
          <p className="text-gray-700 leading-relaxed">
            Go to <strong>Settings → Danger Zone → Delete Account</strong>. All your data will be permanently
            removed within 24 hours. This includes your feeds, articles, bookmarks, collections, tags, and highlights.
            This action cannot be undone.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Exporting your data</h2>
          <p className="text-gray-700 leading-relaxed">
            Go to <strong>Settings → Import &amp; Export → Export Data</strong>. You can download your data as JSON
            and your feeds as OPML at any time. No waiting, no request forms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Contact</h2>
          <p className="text-gray-700 leading-relaxed">
            For privacy inquiries or data requests, contact us at{" "}
            <a href="mailto:privacy@feedvault.app" className="text-indigo-600 hover:underline">
              privacy@feedvault.app
            </a>
            . We aim to respond within 48 hours.
          </p>
        </section>
      </div>
    </div>
  );
}
