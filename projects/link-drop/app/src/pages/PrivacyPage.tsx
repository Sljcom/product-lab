import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";

export function PrivacyPage() {
  return (
    <>
      <motion.div
        className="mx-auto max-w-3xl px-4 py-12"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="font-heading text-3xl font-bold text-text-primary mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-text-tertiary mb-8">
          Last updated: February 1, 2026
        </p>

        <div className="max-w-none space-y-6 text-text-secondary text-sm leading-relaxed">
          <section>
            <h2 className="font-heading text-lg font-semibold text-text-primary">
              1. What We Collect
            </h2>
            <p>
              We collect only the minimum data necessary to provide the LinkDrop
              service:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <strong>Account information:</strong> Email address, display
                name, and password (hashed, never stored in plain text).
              </li>
              <li>
                <strong>Content you create:</strong> Drops (collections), saved
                links with their titles, descriptions, and URLs, and tags you
                add.
              </li>
              <li>
                <strong>Usage data:</strong> Only with your explicit consent.
                Basic analytics like page views and feature usage to improve the
                product. No tracking without consent.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-text-primary">
              2. How We Use Your Data
            </h2>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>To provide and maintain the LinkDrop service</li>
              <li>To display your public Drops to other users (if you choose to make them public)</li>
              <li>To improve the product (only with analytics consent)</li>
              <li>To send essential account notifications (password reset, etc.)</li>
            </ul>
            <p className="mt-2">
              We do <strong>not</strong> sell, rent, or share your personal data
              with third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-text-primary">
              3. Cookies & Storage
            </h2>
            <p>
              We use the following types of browser storage:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <strong>Essential cookies:</strong> Authentication session
                cookies. Set without consent as they are required for the service
                to function.
              </li>
              <li>
                <strong>Functional storage:</strong> Your UI preferences (view
                mode, sidebar state) stored in localStorage. No consent required.
              </li>
              <li>
                <strong>Analytics:</strong> Only loaded after explicit opt-in
                consent via our cookie banner.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-text-primary">
              4. Your Rights
            </h2>
            <p>Under GDPR and similar regulations, you have the right to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <strong>Access:</strong> View all data we hold about you
              </li>
              <li>
                <strong>Export:</strong> Download all your data as JSON (Settings
                &rarr; Export Data)
              </li>
              <li>
                <strong>Delete:</strong> Permanently delete your account and all
                associated data (Settings &rarr; Delete Account)
              </li>
              <li>
                <strong>Withdraw consent:</strong> Change your cookie preferences
                at any time
              </li>
              <li>
                <strong>Rectification:</strong> Update your account information
                in Settings
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-text-primary">
              5. Data Storage & Security
            </h2>
            <p>
              Your data is stored on Supabase (PostgreSQL) servers with
              encryption in transit (HTTPS) and at rest. We use Row Level
              Security (RLS) to ensure you can only access your own data.
              Passwords are hashed using bcrypt.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-text-primary">
              6. Data Retention
            </h2>
            <p>
              We retain your data for as long as your account is active. If you
              delete your account, all associated data is permanently removed
              within 24 hours. We do not retain backups of deleted accounts.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-text-primary">
              7. Third-Party Services
            </h2>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <strong>Supabase:</strong> Database, authentication, and file
                storage.{" "}
                <a
                  href="https://supabase.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-500 hover:underline"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <strong>Vercel:</strong> Hosting and CDN.{" "}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-500 hover:underline"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-text-primary">
              8. Contact
            </h2>
            <p>
              For privacy-related questions, contact us at{" "}
              <a
                href="mailto:privacy@linkdrop.app"
                className="text-primary-500 hover:underline"
              >
                privacy@linkdrop.app
              </a>
              .
            </p>
          </section>
        </div>
      </motion.div>
      <Footer />
    </>
  );
}
