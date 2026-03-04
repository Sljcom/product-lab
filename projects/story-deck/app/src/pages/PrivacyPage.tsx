import { motion } from "framer-motion";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2
        className="text-xl font-bold text-inkwell mb-3"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {title}
      </h2>
      <div className="space-y-3 text-sm text-sepia font-sans leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1
          className="text-4xl font-bold text-inkwell mb-2"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Privacy Policy
        </h1>
        <p className="text-sm text-sepia-light font-sans mb-10">
          Last updated: February 2026
        </p>

        <Section title="Who We Are">
          <p>
            StoryDeck is a family storytelling application that lets parents and
            children build interactive branching stories together. We are
            committed to protecting your privacy and handling your data
            responsibly.
          </p>
        </Section>

        <Section title="What We Collect">
          <p>We collect only what is necessary to provide the service:</p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>
              <strong>Account data:</strong> Your email address and chosen
              display name
            </li>
            <li>
              <strong>Story content:</strong> The stories and scenes you write
              (stored securely in our database)
            </li>
            <li>
              <strong>Usage data (only with consent):</strong> Anonymous page
              views and feature usage — only collected after you accept
              non-essential cookies
            </li>
          </ul>
          <p>
            We do NOT collect data from children. StoryDeck accounts are
            adults-only (18+). Children interact with the app through their
            parent&apos;s account.
          </p>
        </Section>

        <Section title="How We Use Your Data">
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>To provide and improve the StoryDeck service</li>
            <li>To send transactional emails (account confirmation, password reset)</li>
            <li>To process payments via Stripe (if you subscribe to Pro)</li>
            <li>
              To send product updates — only if you explicitly opt in (we don&apos;t
              send marketing emails by default)
            </li>
          </ul>
          <p>
            We never sell your data. We never share it with third parties except
            as described above.
          </p>
        </Section>

        <Section title="Cookies and Tracking">
          <p>
            StoryDeck uses two categories of cookies:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>
              <strong>Essential cookies:</strong> Required for authentication
              and security (session tokens). These are always active.
            </li>
            <li>
              <strong>Analytics cookies:</strong> Anonymous usage tracking to
              help us improve the product. These are only set after you give
              explicit consent.
            </li>
          </ul>
          <p>
            You can change your cookie preferences at any time via the Cookie
            Preferences link in the footer or in Settings.
          </p>
        </Section>

        <Section title="Data Storage and Security">
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>
              Your data is stored in Supabase (PostgreSQL) with row-level
              security policies — you can only access your own stories
            </li>
            <li>All data is transmitted over HTTPS</li>
            <li>
              Passwords are hashed by Supabase Auth — we never see your
              password in plaintext
            </li>
            <li>
              Payment data is handled by Stripe — we never store card numbers
            </li>
          </ul>
        </Section>

        <Section title="Your Rights (GDPR)">
          <p>
            If you are in the European Economic Area (EEA) or UK, you have the
            following rights:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>
              <strong>Access:</strong> Request a copy of your data (use the
              &ldquo;Export My Data&rdquo; feature in Settings)
            </li>
            <li>
              <strong>Deletion:</strong> Delete your account and all associated
              data (use &ldquo;Delete Account&rdquo; in Settings)
            </li>
            <li>
              <strong>Portability:</strong> Export your stories in JSON format
            </li>
            <li>
              <strong>Correction:</strong> Update your display name or email in
              Settings
            </li>
            <li>
              <strong>Objection:</strong> Opt out of analytics via Cookie
              Preferences
            </li>
          </ul>
        </Section>

        <Section title="Data Retention">
          <p>
            We retain your data for as long as your account exists. If you
            delete your account, your stories and profile are deleted within 30
            days. Backups may retain data for up to 90 days before being
            overwritten.
          </p>
        </Section>

        <Section title="Children's Privacy (COPPA)">
          <p>
            StoryDeck is a service for adults (18+). We do not knowingly
            collect information from children under 13. Children use the app
            through their parent&apos;s account only. If you believe we have
            accidentally collected data from a child, contact us immediately at
            the address below.
          </p>
        </Section>

        <Section title="Contact Us">
          <p>
            For privacy questions, data requests, or concerns, email us at:{" "}
            <a
              href="mailto:privacy@storydeck.app"
              className="text-amber-story hover:text-amber-deep underline"
            >
              privacy@storydeck.app
            </a>
          </p>
        </Section>
      </motion.div>
    </div>
  );
}

export default PrivacyPage;
