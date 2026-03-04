import PageLayout from "@/components/layout/PageLayout";
import { APP_NAME } from "@/lib/constants";

function PrivacyPolicyPage() {
  return (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Privacy Policy
        </h1>

        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600">Last updated: February 2026</p>

          <h2 className="mt-8 text-xl font-semibold text-gray-900">
            What Data We Collect
          </h2>
          <p className="text-gray-600">
            {APP_NAME} collects only the data needed to provide our service:
          </p>
          <ul className="list-disc pl-6 text-gray-600">
            <li>
              <strong>Account info:</strong> Email address, display name, and
              avatar (if you create an account)
            </li>
            <li>
              <strong>Quiz data:</strong> Quiz decks and questions you create
            </li>
            <li>
              <strong>Game data:</strong> Game participation, scores, and answers
            </li>
            <li>
              <strong>Guest players:</strong> Only a temporary display name
              (no email or account required)
            </li>
          </ul>

          <h2 className="mt-8 text-xl font-semibold text-gray-900">
            How We Use Your Data
          </h2>
          <ul className="list-disc pl-6 text-gray-600">
            <li>To provide the quiz and game service</li>
            <li>To display your profile and game statistics</li>
            <li>To improve the service (anonymized, aggregated data only)</li>
          </ul>

          <h2 className="mt-8 text-xl font-semibold text-gray-900">
            Cookies & Storage
          </h2>
          <p className="text-gray-600">We use:</p>
          <ul className="list-disc pl-6 text-gray-600">
            <li>
              <strong>Essential cookies:</strong> Authentication session (always
              active)
            </li>
            <li>
              <strong>Local storage:</strong> Cookie consent preference, theme
              preference, game session state
            </li>
            <li>
              <strong>Analytics:</strong> Only loaded after you consent via the
              cookie banner
            </li>
          </ul>

          <h2 className="mt-8 text-xl font-semibold text-gray-900">
            Your Rights
          </h2>
          <ul className="list-disc pl-6 text-gray-600">
            <li>
              <strong>Access:</strong> View your profile data anytime at /profile
            </li>
            <li>
              <strong>Export:</strong> Download all your data as JSON from your
              profile settings
            </li>
            <li>
              <strong>Delete:</strong> Permanently delete your account and all
              associated data from your profile settings
            </li>
            <li>
              <strong>Cookie control:</strong> Accept or reject non-essential
              cookies via the consent banner. You can change your preference
              anytime by clearing your browser storage.
            </li>
          </ul>

          <h2 className="mt-8 text-xl font-semibold text-gray-900">
            Data Storage & Security
          </h2>
          <p className="text-gray-600">
            Your data is stored in Supabase (PostgreSQL) with row-level security
            policies. All data is transmitted over HTTPS. We do not sell or share
            your personal data with third parties.
          </p>

          <h2 className="mt-8 text-xl font-semibold text-gray-900">
            Third-Party Services
          </h2>
          <ul className="list-disc pl-6 text-gray-600">
            <li>
              <strong>Supabase:</strong> Authentication, database, and realtime
              services
            </li>
            <li>
              <strong>OpenAI:</strong> AI quiz generation (your topic text is
              sent to OpenAI for question generation — no personal data is
              included)
            </li>
            <li>
              <strong>Vercel:</strong> Website hosting
            </li>
          </ul>

          <h2 className="mt-8 text-xl font-semibold text-gray-900">
            Contact
          </h2>
          <p className="text-gray-600">
            For privacy questions, contact us at privacy@quizcraft.app
          </p>
        </div>
      </div>
    </PageLayout>
  );
}

export default PrivacyPolicyPage;
