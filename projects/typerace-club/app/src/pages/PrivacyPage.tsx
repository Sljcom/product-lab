import { motion } from 'framer-motion'
import { Logo } from '@/components/Logo'
import { Link } from 'react-router-dom'

export function PrivacyPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl space-y-8"
    >
      <div>
        <Link to="/" className="inline-block mb-6 text-xl">
          <Logo />
        </Link>
        <h1 className="font-heading text-3xl font-bold text-[var(--color-cloud)]">Privacy Policy</h1>
        <p className="mt-2 text-sm text-[var(--color-fog)]">Last updated: February 17, 2026</p>
      </div>

      <div className="space-y-6 text-[var(--color-fog)] leading-relaxed">
        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-[var(--color-cloud)]">What we collect</h2>
          <p>TypeRace.club collects only what is necessary to provide the service:</p>
          <ul className="mt-3 space-y-2 list-disc list-inside">
            <li><strong className="text-[var(--color-cloud)]">Account data:</strong> Email address, username (required to create an account)</li>
            <li><strong className="text-[var(--color-cloud)]">Race data:</strong> WPM, accuracy, race date, and text raced (to display leaderboards and your history)</li>
            <li><strong className="text-[var(--color-cloud)]">Session data:</strong> Authentication tokens stored in your browser (essential, required to stay logged in)</li>
            <li><strong className="text-[var(--color-cloud)]">Analytics (optional):</strong> Page views and session counts — only collected with your consent</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-[var(--color-cloud)]">Cookies</h2>
          <p>We use two types of cookies:</p>
          <ul className="mt-3 space-y-2 list-disc list-inside">
            <li><strong className="text-[var(--color-cloud)]">Essential cookies:</strong> Authentication session cookies. These are required for you to stay logged in. We set these without consent as they are necessary for the service.</li>
            <li><strong className="text-[var(--color-cloud)]">Analytics cookies:</strong> Used to understand how people use the site (e.g., page views). These are only set after you explicitly consent.</li>
          </ul>
          <p className="mt-3">You can change your cookie preferences at any time by clicking the cookie preferences link in the footer.</p>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-[var(--color-cloud)]">How we use your data</h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>To display your profile, stats, and leaderboard ranking</li>
            <li>To maintain your daily streak and race history</li>
            <li>To send you account-related emails (verification, password reset)</li>
            <li>We do <strong className="text-[var(--color-cloud)]">not</strong> sell your data to third parties</li>
            <li>We do <strong className="text-[var(--color-cloud)]">not</strong> use your data for advertising</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-[var(--color-cloud)]">Your rights (GDPR)</h2>
          <p>If you are in the European Economic Area or UK, you have the following rights:</p>
          <ul className="mt-3 space-y-2 list-disc list-inside">
            <li><strong className="text-[var(--color-cloud)]">Access:</strong> Request a copy of all data we hold about you</li>
            <li><strong className="text-[var(--color-cloud)]">Deletion:</strong> Delete your account and all associated data from your Profile settings</li>
            <li><strong className="text-[var(--color-cloud)]">Portability:</strong> Export your race history as JSON or CSV from your Profile settings</li>
            <li><strong className="text-[var(--color-cloud)]">Rectification:</strong> Update your username or email from your Profile settings</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-[var(--color-cloud)]">Data retention</h2>
          <p>Your account and race data are retained for as long as your account is active. If you delete your account, all personal data is permanently deleted within 30 days. Race data that appears on public leaderboards is anonymized on account deletion.</p>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-[var(--color-cloud)]">Security</h2>
          <p>All data is transmitted over HTTPS. Passwords are never stored in plain text — authentication is handled by Supabase Auth using industry-standard bcrypt hashing. Your race data is stored in a PostgreSQL database with row-level security policies.</p>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-xl font-semibold text-[var(--color-cloud)]">Contact</h2>
          <p>Questions? Email us at <a href="mailto:privacy@typerace.club" className="text-[var(--color-race-gold)] hover:underline">privacy@typerace.club</a></p>
        </section>
      </div>
    </motion.div>
  )
}
