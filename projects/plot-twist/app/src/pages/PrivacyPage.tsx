import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1 mx-auto max-w-2xl px-4 py-12">
        <h1 className="font-heading text-3xl font-bold mb-8">Privacy Policy</h1>

        <div className="space-y-6 text-lavender text-sm leading-relaxed">
          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-50 mb-2">
              What We Collect
            </h2>
            <p>
              PlotTwist collects <strong>no personal data</strong>. We don't require
              accounts, emails, or any form of registration. The display name you
              enter is stored only in your browser's memory during the game session
              and is never saved to any database.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-50 mb-2">
              Game Data
            </h2>
            <p>
              All game data (story prompts, plot twists, votes, scores) exists only
              in real-time memory during your game session. When the game ends or all
              players disconnect, this data is permanently deleted. We do not store
              game history, submissions, or any content you create during gameplay.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-50 mb-2">
              Cookies & Local Storage
            </h2>
            <p>
              We use <strong>essential cookies and local storage only</strong>:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Cookie consent preference (whether you accepted or rejected cookies)</li>
              <li>No analytics cookies or tracking cookies are used</li>
              <li>No third-party cookies</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-50 mb-2">
              Third-Party Services
            </h2>
            <p>
              PlotTwist uses <strong>Supabase Realtime</strong> for multiplayer
              game synchronization. Supabase processes connection data (IP address)
              to maintain the real-time connection. No personal information is sent
              to Supabase — only anonymous game state data.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-50 mb-2">
              Data Retention
            </h2>
            <p>
              Since we don't collect personal data, there's nothing to retain.
              Game sessions are ephemeral — data exists only while you're playing.
              Cookie consent state is stored in your browser's localStorage until
              you clear your browser data.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-50 mb-2">
              Your Rights
            </h2>
            <p>
              Under GDPR, you have the right to access, rectify, and delete your
              personal data. Since PlotTwist doesn't collect personal data, these
              rights are automatically satisfied. You can clear your browser's
              localStorage at any time to remove cookie consent preferences.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-50 mb-2">
              Children's Privacy
            </h2>
            <p>
              PlotTwist does not knowingly collect data from anyone, including
              children under 13. Since no data is collected, no special protections
              are needed.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-50 mb-2">
              Changes to This Policy
            </h2>
            <p>
              If we change this privacy policy, we'll update this page. Since we
              don't collect email addresses, we can't notify you directly — please
              check back periodically.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-50 mb-2">
              Contact
            </h2>
            <p>
              For privacy-related questions, please open an issue on our GitHub
              repository.
            </p>
          </section>

          <p className="text-xs text-lavender/60 pt-4 border-t border-slate-soft/30">
            Last updated: February 2026
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default PrivacyPage;
