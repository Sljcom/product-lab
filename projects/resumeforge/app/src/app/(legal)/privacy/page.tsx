import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "ResumeForge privacy policy — how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Privacy Policy</h1>
      <p className="mb-6 text-sm text-gray-500">Last updated: February 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-gray-900">1. What We Collect</h2>
          <p className="text-gray-600">
            We only collect what is necessary to provide our resume tailoring service:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            <li><strong>Account data:</strong> Name, email address (when you create an account)</li>
            <li><strong>Resume data:</strong> Resume text you upload or paste for tailoring</li>
            <li><strong>Job description data:</strong> Job descriptions you paste for matching</li>
            <li><strong>Payment data:</strong> Processed securely by Stripe — we never see your full card number</li>
            <li><strong>Usage data:</strong> Number of tailorings used (for free tier limits)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">2. How We Use Your Data</h2>
          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            <li>To provide the resume tailoring service</li>
            <li>To save your tailoring history (logged-in users only)</li>
            <li>To process payments via Stripe</li>
            <li>To enforce free tier usage limits</li>
          </ul>
          <p className="font-medium text-gray-800">
            We never use your resume data to train AI models. Your data is yours.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">3. Data Retention</h2>
          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            <li>Resume and tailoring data is automatically deleted after <strong>30 days of inactivity</strong></li>
            <li>Anonymous usage tokens are deleted monthly</li>
            <li>Account data is retained until you delete your account</li>
            <li>Payment records are retained as required by law</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">4. Cookies & Storage</h2>
          <p className="text-gray-600">We use the following cookies and browser storage:</p>
          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            <li><strong>Essential:</strong> Authentication session cookies (required for login)</li>
            <li><strong>Functional:</strong> Cookie consent preference, anonymous session token (for free tier tracking)</li>
            <li><strong>Analytics:</strong> Only loaded after you give consent. We use privacy-friendly analytics.</li>
          </ul>
          <p className="text-gray-600">
            You can reject non-essential cookies at any time via the cookie consent banner.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">5. Third-Party Services</h2>
          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            <li><strong>Supabase:</strong> Database hosting and authentication</li>
            <li><strong>Anthropic (Claude):</strong> AI processing for resume tailoring (your resume text is sent to their API for processing only — not used for training)</li>
            <li><strong>Stripe:</strong> Payment processing</li>
            <li><strong>Vercel:</strong> Web hosting</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">6. Your Rights (GDPR)</h2>
          <p className="text-gray-600">You have the right to:</p>
          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            <li><strong>Access:</strong> Export all your data from Settings</li>
            <li><strong>Rectification:</strong> Update your profile information</li>
            <li><strong>Erasure:</strong> Delete your account and all data from Settings</li>
            <li><strong>Data portability:</strong> Export your data as JSON</li>
            <li><strong>Withdraw consent:</strong> Update cookie preferences at any time</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">7. Security</h2>
          <p className="text-gray-600">
            We use HTTPS encryption for all communications, secure httpOnly cookies for sessions,
            and follow industry security best practices. Your resume data is encrypted in transit
            and at rest.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">8. Contact</h2>
          <p className="text-gray-600">
            For privacy questions or data requests, contact us at privacy@resumeforge.app.
          </p>
        </section>
      </div>
    </div>
  );
}
