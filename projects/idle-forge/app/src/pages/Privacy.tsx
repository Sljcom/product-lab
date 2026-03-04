import { motion } from "framer-motion";

export function Privacy() {
  return (
    <motion.div
      className="mx-auto max-w-3xl px-4 py-12"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="font-heading text-3xl font-bold text-parchment">Privacy Policy</h1>
      <p className="mt-2 text-sm text-iron">Last updated: February 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-smoke">
        <section>
          <h2 className="font-heading text-xl font-semibold text-parchment">What We Collect</h2>
          <p className="mt-2">
            <strong className="text-parchment">Without an account:</strong> IdleForge stores your game progress (resources, upgrades, level) in your browser&apos;s localStorage. No personal data is collected. No cookies are used for tracking.
          </p>
          <p className="mt-2">
            <strong className="text-parchment">With an account:</strong> If you create an account for cloud saves and leaderboards, we store your email address, display name, and game progress on our servers (Supabase, hosted in the EU).
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-parchment">Cookies & Storage</h2>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li><strong className="text-parchment">Essential:</strong> Cookie consent preference (localStorage) — always stored</li>
            <li><strong className="text-parchment">Game data:</strong> Save game state (localStorage) — functional, no consent needed</li>
            <li><strong className="text-parchment">Analytics:</strong> Only loaded if you explicitly consent. We use privacy-friendly analytics with no cross-site tracking.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-parchment">How We Use Your Data</h2>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>Save your game progress so you can continue playing</li>
            <li>Display your score on leaderboards (if you opt in)</li>
            <li>Send you daily challenge reminders (only if you enable notifications)</li>
          </ul>
          <p className="mt-2">We never sell, share, or monetize your personal data.</p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-parchment">Your Rights</h2>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li><strong className="text-parchment">Export:</strong> Download all your game data as JSON from Settings</li>
            <li><strong className="text-parchment">Delete:</strong> Delete all your data from Settings. For account deletion, use the Delete Account button.</li>
            <li><strong className="text-parchment">Consent:</strong> Change your cookie preferences anytime from Settings</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-parchment">Data Retention</h2>
          <p className="mt-2">
            Local game saves persist until you clear them. Cloud saves for inactive accounts are deleted after 12 months of inactivity.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-parchment">Third-Party Services</h2>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li><strong className="text-parchment">Supabase:</strong> Authentication and database (EU-hosted)</li>
            <li><strong className="text-parchment">Vercel:</strong> Web hosting and CDN</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-parchment">Contact</h2>
          <p className="mt-2">
            For privacy questions, contact us at privacy@idleforge.com.
          </p>
        </section>
      </div>
    </motion.div>
  );
}
