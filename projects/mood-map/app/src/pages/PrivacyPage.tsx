import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";

export function PrivacyPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg">
      <nav className="px-6 py-4 flex items-center gap-4 border-b border-border bg-surface sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg text-ink-secondary hover:bg-bg transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
          aria-label="Go back"
        >
          <ArrowLeft size={18} />
        </button>
        <Logo size={24} />
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="font-heading font-bold text-3xl text-ink-primary mb-2">Privacy Policy</h1>
        <p className="text-sm text-ink-tertiary mb-8">Last updated: February 17, 2026</p>

        <div className="prose prose-sm max-w-none text-ink-secondary leading-relaxed space-y-6">

          <section>
            <h2 className="font-heading font-semibold text-lg text-ink-primary mb-2">The Short Version</h2>
            <p>
              MoodMap stores your mood entries on <strong>your device</strong> by default. We don't track you, sell your data, or share your location with anyone. Your data is yours — always.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-lg text-ink-primary mb-2">What We Collect</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Mood entries</strong> — mood level (1-5), optional note (up to 100 characters), timestamp. Stored locally in your browser (IndexedDB).
              </li>
              <li>
                <strong>Location data</strong> — GPS coordinates, only when you explicitly tap "Use my location." Never collected passively or in the background. Stored on your device only.
              </li>
              <li>
                <strong>Account info</strong> (if you sign up) — email address only, via Supabase Auth.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-lg text-ink-primary mb-2">What We Don't Collect</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>No passive location tracking (we never access GPS without your action)</li>
              <li>No behavioral analytics or tracking pixels</li>
              <li>No ad tracking or third-party marketing pixels</li>
              <li>No device fingerprinting</li>
              <li>No audio or camera data</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-lg text-ink-primary mb-2">Cookies</h2>
            <p>We use <strong>essential cookies only</strong> (session/auth state) unless you accept analytics in our cookie consent banner. You can change your preference anytime in Settings.</p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-lg text-ink-primary mb-2">Data Storage</h2>
            <p>
              All mood entries are stored in your browser's IndexedDB — this is local storage on your device, not a server. If you create an account and opt into cloud sync, entries are sent to our Supabase database (hosted in the EU, encrypted at rest and in transit).
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-lg text-ink-primary mb-2">Your Rights (GDPR)</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Right to access:</strong> Export all your data as JSON from Settings.</li>
              <li><strong>Right to erasure:</strong> Delete all your data from Settings → "Delete All Data".</li>
              <li><strong>Right to portability:</strong> Your JSON export includes all fields we store.</li>
              <li><strong>Right to withdraw consent:</strong> Change cookie preferences anytime in Settings.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-lg text-ink-primary mb-2">Data Retention</h2>
            <p>Local data persists until you delete it or clear your browser storage. Cloud data (if opted in) is retained until you delete your account. We do not set automatic expiration.</p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-lg text-ink-primary mb-2">Third-Party Services</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Supabase</strong> — database and auth, if you create an account. <a href="https://supabase.com/privacy" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Supabase Privacy Policy</a></li>
              <li><strong>OpenStreetMap / CartoDB</strong> — map tiles. No user data is shared. <a href="https://carto.com/legal/#privacy" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">CartoDB Privacy</a></li>
              <li><strong>Nominatim</strong> — reverse geocoding for place names. Queries include coordinates only; no account data. <a href="https://osmfoundation.org/wiki/Privacy_Policy" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">OSM Privacy</a></li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-lg text-ink-primary mb-2">Contact</h2>
            <p>Questions about this policy? Email us at <a href="mailto:privacy@moodmap.app" className="text-accent hover:underline">privacy@moodmap.app</a></p>
          </section>
        </div>
      </main>
    </div>
  );
}
