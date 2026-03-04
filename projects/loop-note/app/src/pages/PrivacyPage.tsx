import { Link } from 'react-router-dom'
import { LoopNoteLogo } from '@/components/illustrations/LoopNoteLogo'

export function PrivacyPage() {
  return (
    <div className="min-h-dvh" style={{ backgroundColor: '#1A1B2E' }}>
      <header className="flex items-center px-6 py-4 max-w-3xl mx-auto">
        <Link to="/">
          <LoopNoteLogo size={28} withText />
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10 flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-serif text-cream mb-2">Privacy Policy</h1>
          <p className="text-pewter text-sm">Last updated: February 2026</p>
        </div>

        <div className="prose-sm text-pewter leading-relaxed flex flex-col gap-6">
          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-serif text-cream">Summary</h2>
            <p>LoopNote is a voice journaling app. We take privacy seriously. The short version: your voice never leaves your browser, we collect only what's necessary to run the service, and you can delete everything at any time.</p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-serif text-cream">What We Collect</h2>
            <ul className="list-disc pl-5 flex flex-col gap-1">
              <li><strong className="text-cream">Email address</strong> — required to create an account</li>
              <li><strong className="text-cream">Journal entry text</strong> — the transcript text you save (not audio)</li>
              <li><strong className="text-cream">Mood ratings</strong> — the 1-5 ratings you assign to entries</li>
              <li><strong className="text-cream">Usage data</strong> — only with your explicit consent (see cookies section)</li>
            </ul>
            <p>We do <strong className="text-cream">not</strong> collect: audio recordings (voice is processed by your browser locally), passwords (stored as hashes by Supabase), payment details (handled by Stripe).</p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-serif text-cream">Voice Processing</h2>
            <p>LoopNote uses your browser's built-in Web Speech API to convert speech to text. This processing happens entirely on your device or through your browser's speech service (Chrome uses Google's speech service). We never receive, store, or transmit your audio recordings.</p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-serif text-cream">Cookies & Tracking</h2>
            <p>We use essential cookies to keep you logged in. Optional analytics cookies (only with your consent) help us understand how people use LoopNote so we can improve it. You can accept or reject optional cookies when you first visit, and change your preference in Settings at any time.</p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-serif text-cream">Data Storage</h2>
            <p>Your data is stored in Supabase (PostgreSQL) on servers in the EU or US depending on your plan. Data is encrypted in transit (HTTPS) and at rest. Row-level security ensures you can only access your own data.</p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-serif text-cream">Your Rights (GDPR)</h2>
            <ul className="list-disc pl-5 flex flex-col gap-1">
              <li><strong className="text-cream">Access:</strong> Export all your data from Settings → Export Journal</li>
              <li><strong className="text-cream">Deletion:</strong> Delete your account from Settings → Delete Account. This removes all entries and profile data permanently.</li>
              <li><strong className="text-cream">Portability:</strong> Data export is available in JSON format for all users</li>
              <li><strong className="text-cream">Correction:</strong> Contact us to correct any account information</li>
            </ul>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-serif text-cream">Data Retention</h2>
            <p>We retain your data as long as your account is active. When you delete your account, all data is deleted within 7 days. Backups are purged within 30 days.</p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-serif text-cream">Third-Party Services</h2>
            <ul className="list-disc pl-5 flex flex-col gap-1">
              <li><strong className="text-cream">Supabase</strong> — database and authentication</li>
              <li><strong className="text-cream">Stripe</strong> — payment processing (Pro subscribers only)</li>
              <li><strong className="text-cream">Vercel</strong> — hosting</li>
            </ul>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-serif text-cream">Contact</h2>
            <p>Questions about privacy? Email us at privacy@loopnote.app</p>
          </section>
        </div>
      </main>
    </div>
  )
}
