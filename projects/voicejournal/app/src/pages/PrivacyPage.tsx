import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

function PrivacyPage() {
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

        <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-400">
          Last updated: February 2026
        </p>

        <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-gray-600">
          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              What We Collect
            </h2>
            <p className="mt-2">
              VoiceJournal collects only what's necessary to provide the service:
            </p>
            <ul className="mt-2 list-disc pl-5 flex flex-col gap-1">
              <li>Email address and name (for your account)</li>
              <li>Voice recordings (processed into text, then discarded by default)</li>
              <li>Journal entry text and mood data</li>
              <li>Subscription and payment status (processed by Stripe — we don't store card details)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              How We Use Your Data
            </h2>
            <ul className="mt-2 list-disc pl-5 flex flex-col gap-1">
              <li>To transcribe your voice recordings into journal entries</li>
              <li>To analyze mood patterns and generate insights</li>
              <li>To sync your entries across devices (premium feature)</li>
              <li>To improve the service (anonymized, aggregated data only)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Voice Recording Privacy
            </h2>
            <p className="mt-2">
              Free tier: Your voice is transcribed <strong>locally in your browser</strong>{" "}
              using on-device AI. The audio never leaves your device.
            </p>
            <p className="mt-2">
              Premium tier: Your voice is sent to our secure transcription service
              (OpenAI Whisper API) for faster, more accurate results. Audio is
              processed and immediately discarded — it is not stored on our servers
              or by OpenAI.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Cookies & Storage
            </h2>
            <p className="mt-2">
              We use essential cookies for authentication and session management.
              Analytics cookies are only set with your explicit consent. You can
              change your cookie preferences at any time in Settings.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Your Rights
            </h2>
            <ul className="mt-2 list-disc pl-5 flex flex-col gap-1">
              <li><strong>Access:</strong> View all your data in the app</li>
              <li><strong>Export:</strong> Download all your data as JSON from Settings</li>
              <li><strong>Delete:</strong> Permanently delete your account and all data from Settings</li>
              <li><strong>Consent:</strong> Change cookie preferences at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Data Sharing
            </h2>
            <p className="mt-2">
              We do <strong>not</strong> sell your data. We do not share your personal
              data with third parties except:
            </p>
            <ul className="mt-2 list-disc pl-5 flex flex-col gap-1">
              <li>Stripe — for payment processing</li>
              <li>Supabase — for database hosting (encrypted)</li>
              <li>OpenAI — for voice transcription (premium only, audio not stored)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">
              Data Retention
            </h2>
            <p className="mt-2">
              Your journal entries are stored as long as your account is active.
              When you delete your account, all data is permanently removed within
              30 days. Anonymized, aggregated analytics data may be retained.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
            <p className="mt-2">
              Questions about privacy? Contact us at privacy@voicejournal.app
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPage;
