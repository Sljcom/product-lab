import { motion } from "framer-motion";
import { Shield } from "lucide-react";

function PrivacyPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl px-4 py-8"
    >
      <div className="mb-8 flex items-center gap-3">
        <Shield className="size-8 text-brand-accent" />
        <h1 className="font-heading text-3xl font-bold text-brand-text">
          Privacy Policy
        </h1>
      </div>

      <div className="space-y-8 text-brand-text-secondary leading-relaxed">
        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-brand-text">
            What We Collect
          </h2>
          <p>TypeTown collects the minimum data necessary to provide the service:</p>
          <ul className="mt-2 ml-6 list-disc space-y-1">
            <li><strong>Account users:</strong> Email address, username, and password hash (for authentication)</li>
            <li><strong>Race history:</strong> WPM, accuracy, completion time, and text passage for each race</li>
            <li><strong>Guest users:</strong> No data is stored permanently. Guest names and session data are cleared when the browser closes.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-brand-text">
            How We Use Your Data
          </h2>
          <ul className="ml-6 list-disc space-y-1">
            <li>Display your stats on your personal dashboard</li>
            <li>Show you on leaderboards (username and WPM only)</li>
            <li>Send race results and speed cards (user-initiated only)</li>
          </ul>
          <p className="mt-2">We do not sell, share, or rent your data to third parties.</p>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-brand-text">
            Cookies & Storage
          </h2>
          <p>TypeTown uses the following browser storage:</p>
          <ul className="mt-2 ml-6 list-disc space-y-1">
            <li><strong>Essential cookies:</strong> Authentication session (Supabase auth token). Set without consent.</li>
            <li><strong>localStorage:</strong> Guest username, cookie consent preferences, UI preferences. No tracking data.</li>
            <li><strong>Analytics:</strong> Only loaded after explicit user consent via the cookie banner.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-brand-text">
            Your Rights
          </h2>
          <ul className="ml-6 list-disc space-y-1">
            <li><strong>Access:</strong> View all your data on the Dashboard page</li>
            <li><strong>Export:</strong> Download all your data as JSON from Settings</li>
            <li><strong>Delete:</strong> Permanently delete your account and all data from Settings</li>
            <li><strong>Cookie preferences:</strong> Change your consent at any time from the cookie banner</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-brand-text">
            Data Retention
          </h2>
          <p>
            Account data is retained until you delete your account. Guest session data
            is not stored permanently. Race results older than 1 year may be anonymized
            for aggregate statistics.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-brand-text">
            Security
          </h2>
          <p>
            All data is transmitted over HTTPS. Passwords are hashed using bcrypt.
            Database access is protected with Row Level Security (RLS) policies.
            We do not store payment information directly — Stripe handles all payment processing.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-brand-text">
            Contact
          </h2>
          <p>
            For privacy questions, data requests, or concerns, contact us via the GitHub repository.
          </p>
        </section>

        <p className="text-sm text-brand-text-muted">
          Last updated: February 18, 2026
        </p>
      </div>
    </motion.div>
  );
}

export default PrivacyPage;
