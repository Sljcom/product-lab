import { Link } from "react-router-dom";
import { APP_NAME } from "@/lib/constants";

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <Link
        to="/"
        className="mb-8 block text-xl font-bold text-primary-600"
      >
        {APP_NAME}
      </Link>

      <h1 className="mb-6 text-3xl font-bold text-gray-900">
        Privacy Policy
      </h1>

      <div className="prose prose-gray max-w-none space-y-6 text-sm text-gray-600">
        <p>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          What data we collect
        </h2>
        <p>
          We collect only what is necessary to provide our service:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Email address and password (for authentication)</li>
          <li>Business name and logo (optional, for branding)</li>
          <li>Client information you enter (names, emails, contact details)</li>
          <li>Invoice, proposal, contract, and project data you create</li>
        </ul>

        <h2 className="text-lg font-semibold text-gray-900">
          How we store your data
        </h2>
        <p>
          Your data is stored securely in Supabase (PostgreSQL) with row-level
          security. All data transmission uses HTTPS encryption. Only you can
          access your data — we use database-level policies to enforce this.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          Cookies and tracking
        </h2>
        <p>
          We use only essential cookies for authentication (Supabase session
          tokens). We do not use analytics or marketing cookies. We do not track
          your behavior across sites.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          Your rights
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Access:</strong> You can view all your data within the app.
          </li>
          <li>
            <strong>Export:</strong> You can export all your data as JSON from
            Settings.
          </li>
          <li>
            <strong>Delete:</strong> You can delete your entire account and all
            associated data from Settings. This is irreversible.
          </li>
          <li>
            <strong>Correction:</strong> You can edit any of your data at any
            time.
          </li>
        </ul>

        <h2 className="text-lg font-semibold text-gray-900">
          Third-party services
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Supabase:</strong> Database and authentication (
            <a
              href="https://supabase.com/privacy"
              className="text-primary-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </a>
            )
          </li>
          <li>
            <strong>Vercel:</strong> Hosting (
            <a
              href="https://vercel.com/legal/privacy-policy"
              className="text-primary-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </a>
            )
          </li>
        </ul>

        <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
        <p>
          For privacy questions, contact us at privacy@freelancerkit.app.
        </p>
      </div>
    </div>
  );
}

export default PrivacyPage;
