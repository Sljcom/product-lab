import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

function TermsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>

        <h1 className="text-3xl font-bold text-gray-900">Terms of Service</h1>
        <p className="mt-2 text-sm text-gray-400">
          Last updated: February 2026
        </p>

        <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-gray-600">
          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Acceptance of Terms
            </h2>
            <p className="mt-2">
              By using VoiceJournal, you agree to these terms. If you don't agree,
              please don't use the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              The Service
            </h2>
            <p className="mt-2">
              VoiceJournal provides voice-to-text journaling with AI mood analysis.
              We aim to keep the service available 24/7 but cannot guarantee
              uninterrupted access.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Your Account
            </h2>
            <ul className="mt-2 list-disc pl-5 flex flex-col gap-1">
              <li>You're responsible for keeping your account secure</li>
              <li>You must be at least 13 years old to use VoiceJournal</li>
              <li>One account per person</li>
              <li>Don't share your account credentials</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Your Content
            </h2>
            <p className="mt-2">
              Your journal entries belong to you. We don't claim ownership of your
              content. We only process it to provide the service (transcription,
              mood analysis, storage).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Subscriptions & Payments
            </h2>
            <ul className="mt-2 list-disc pl-5 flex flex-col gap-1">
              <li>Free tier: limited features, no payment required</li>
              <li>Premium: billed monthly or annually via Stripe</li>
              <li>Cancel anytime — access continues until the end of your billing period</li>
              <li>Refunds handled on a case-by-case basis</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Acceptable Use
            </h2>
            <p className="mt-2">Don't use VoiceJournal to:</p>
            <ul className="mt-2 list-disc pl-5 flex flex-col gap-1">
              <li>Violate any laws</li>
              <li>Harass, abuse, or harm others</li>
              <li>Distribute malware or spam</li>
              <li>Attempt to access other users' data</li>
              <li>Reverse-engineer or exploit the service</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Limitation of Liability
            </h2>
            <p className="mt-2">
              VoiceJournal is provided "as is." We're not liable for data loss,
              inaccurate transcriptions or mood analysis, or service interruptions.
              AI mood detection is not a substitute for professional mental health
              care.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
            <p className="mt-2">
              Questions? Contact us at support@voicejournal.app
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default TermsPage;
