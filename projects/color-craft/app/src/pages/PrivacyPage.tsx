import { motion } from "framer-motion";

function PrivacyPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <h1 className="text-3xl font-bold text-text-primary">Privacy Policy</h1>
      <p className="mt-2 text-sm text-text-muted">
        Last updated: February 18, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-text-secondary">
        <section>
          <h2 className="text-lg font-semibold text-text-primary">
            What We Collect
          </h2>
          <p className="mt-2">
            ColorCraft collects only the minimum data needed to provide our
            service:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>
              <strong>Account data:</strong> Email address and display name when
              you sign up
            </li>
            <li>
              <strong>Palette data:</strong> Palettes you create, save, and
              publish
            </li>
            <li>
              <strong>Preferences:</strong> Theme choice (light/dark) stored
              locally in your browser
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary">
            How We Use It
          </h2>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>To provide and improve the ColorCraft service</li>
            <li>To display your published palettes in the community feed</li>
            <li>To save your palette collections</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary">
            Cookies & Storage
          </h2>
          <p className="mt-2">We use:</p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>
              <strong>Essential cookies:</strong> Authentication session (set
              automatically)
            </li>
            <li>
              <strong>Local storage:</strong> Theme preference, cookie consent
              state (no consent needed — functional)
            </li>
            <li>
              <strong>Analytics:</strong> Only loaded after you explicitly
              consent via our cookie banner
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary">
            Your Rights
          </h2>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>
              <strong>Export your data:</strong> Download all your data as JSON
              from account settings
            </li>
            <li>
              <strong>Delete your account:</strong> Remove all your data
              permanently from account settings
            </li>
            <li>
              <strong>Revoke consent:</strong> Change your cookie preferences at
              any time
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary">
            Data Security
          </h2>
          <p className="mt-2">
            All data is transmitted over HTTPS. We use Supabase for data
            storage with Row Level Security policies ensuring users can only
            access their own data. We do not sell or share your data with third
            parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary">
            Third-Party Services
          </h2>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>
              <strong>Supabase:</strong> Database and authentication (
              <a href="https://supabase.com/privacy" className="text-accent hover:underline">
                Privacy Policy
              </a>
              )
            </li>
            <li>
              <strong>Vercel:</strong> Hosting (
              <a href="https://vercel.com/legal/privacy-policy" className="text-accent hover:underline">
                Privacy Policy
              </a>
              )
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary">Contact</h2>
          <p className="mt-2">
            For privacy questions, contact us at privacy@colorcraft.app
          </p>
        </section>
      </div>
    </motion.div>
  );
}

export default PrivacyPage;
