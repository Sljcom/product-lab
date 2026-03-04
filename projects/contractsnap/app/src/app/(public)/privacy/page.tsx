import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "ContractSnap privacy policy — how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
      <p className="text-sm text-slate-500 mb-8">
        Last updated: February 17, 2026
      </p>

      <div className="prose prose-slate max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">
            1. What We Collect
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            ContractSnap collects only the information necessary to provide our
            contract creation and e-signature services:
          </p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600 list-disc pl-5">
            <li>Account information (name, email, password hash)</li>
            <li>Business profile (business name, address, phone, logo)</li>
            <li>Client information you enter (name, email, company, address)</li>
            <li>Contract content you create</li>
            <li>Signature images (for e-signature functionality)</li>
            <li>Signing metadata (IP address, timestamp, user agent) for audit trails</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">
            2. How We Use Your Data
          </h2>
          <ul className="space-y-1 text-sm text-slate-600 list-disc pl-5">
            <li>To create, store, and manage your contracts</li>
            <li>To send contracts to clients for e-signature</li>
            <li>To generate PDF documents of your contracts</li>
            <li>To maintain legally valid audit trails for signed contracts</li>
            <li>To send you service-related emails (contract updates, account security)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">
            3. Cookies & Storage
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We use the following categories of cookies and browser storage:
          </p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600 list-disc pl-5">
            <li>
              <strong>Essential cookies:</strong> Session authentication, CSRF
              protection. These are required for the app to function and do not
              require consent.
            </li>
            <li>
              <strong>Functional storage:</strong> Your cookie consent
              preferences, UI preferences (localStorage). No consent required.
            </li>
            <li>
              <strong>Analytics:</strong> Only loaded after you give explicit
              consent via our cookie banner. We use privacy-friendly analytics
              that do not track individuals.
            </li>
          </ul>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            You can change your cookie preferences at any time via the cookie
            settings link in the footer.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">
            4. Data Sharing
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We do not sell your data. We share data only with:
          </p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600 list-disc pl-5">
            <li>
              <strong>Supabase:</strong> Our database and authentication provider
              (data stored in the US/EU)
            </li>
            <li>
              <strong>Resend:</strong> Email delivery for sending contracts
            </li>
            <li>
              <strong>Vercel:</strong> Hosting provider
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">
            5. Your Rights
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Under GDPR and applicable privacy laws, you have the right to:
          </p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600 list-disc pl-5">
            <li>
              <strong>Access your data:</strong> Export all your data from
              Settings &gt; Data &amp; Privacy
            </li>
            <li>
              <strong>Delete your data:</strong> Delete your account and all
              associated data from Settings &gt; Data &amp; Privacy
            </li>
            <li>
              <strong>Rectify your data:</strong> Edit your profile and client
              information at any time
            </li>
            <li>
              <strong>Withdraw consent:</strong> Change cookie preferences or
              close your account at any time
            </li>
            <li>
              <strong>Data portability:</strong> Export your data as JSON from
              Settings
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">
            6. Data Retention
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We retain your data for as long as your account is active. Signed
            contracts are retained for 7 years for legal compliance purposes.
            When you delete your account, all personal data is removed within 30
            days except where legal retention is required.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">
            7. Security
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            All data is transmitted over HTTPS. Passwords are hashed using
            industry-standard algorithms. Database access is restricted via
            row-level security policies. We do not store payment card information
            directly — payment processing is handled by Stripe.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-3">
            8. Contact
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            For privacy-related questions, contact us at{" "}
            <a
              href="mailto:privacy@contractsnap.com"
              className="text-teal-600 hover:underline"
            >
              privacy@contractsnap.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
