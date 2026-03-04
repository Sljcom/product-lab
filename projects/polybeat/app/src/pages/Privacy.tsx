import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export function Privacy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-3xl px-4 py-12"
    >
      <div className="flex items-center gap-3 mb-8">
        <Shield className="size-8 text-cyan-beat" />
        <h1 className="font-heading text-3xl font-bold">Privacy Policy</h1>
      </div>

      <div className="space-y-6 text-text-secondary leading-relaxed">
        <section>
          <h2 className="font-heading text-xl font-bold text-text-primary">What We Collect</h2>
          <p className="mt-2">
            PolyBeat collects minimal data to provide the game experience:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li><strong>Game scores:</strong> Your accuracy, combo, and score data when you play the daily challenge (only if you choose to submit to the leaderboard).</li>
            <li><strong>Game settings:</strong> Difficulty preference and volume level, stored locally in your browser.</li>
            <li><strong>Cookie consent state:</strong> Your consent preference, stored locally.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-text-primary">What We Don&apos;t Collect</h2>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>No personal information (name, email, phone)</li>
            <li>No location data</li>
            <li>No device fingerprinting</li>
            <li>No third-party tracking pixels</li>
            <li>No data is sold to anyone, ever</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-text-primary">Cookies & Local Storage</h2>
          <p className="mt-2">PolyBeat uses browser local storage for:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li><strong>Essential:</strong> Cookie consent state (always stored, required for GDPR compliance)</li>
            <li><strong>Functional:</strong> Game settings like difficulty and volume preferences (stored with your consent)</li>
          </ul>
          <p className="mt-2">
            No analytics or marketing cookies are used. The game is entirely client-side — your gameplay data stays in your browser unless you explicitly submit a score to the leaderboard.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-text-primary">Data Storage</h2>
          <p className="mt-2">
            Game settings are stored locally in your browser using localStorage.
            Leaderboard scores (when the feature is active) are stored in a Supabase database.
            No personal identifiers are attached to scores — only a display name you choose.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-text-primary">Your Rights</h2>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li><strong>Delete your data:</strong> Clear your browser&apos;s localStorage to remove all local data. For leaderboard entries, contact us.</li>
            <li><strong>Export your data:</strong> Your game settings are in localStorage and can be viewed in your browser&apos;s developer tools.</li>
            <li><strong>Manage cookies:</strong> You can change your cookie consent at any time by clearing the consent and reloading the page.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-text-primary">Contact</h2>
          <p className="mt-2">
            For privacy questions, reach out via the project&apos;s GitHub repository.
          </p>
        </section>

        <p className="text-xs text-text-muted pt-4 border-t border-border">
          Last updated: February 2026
        </p>
      </div>
    </motion.div>
  );
}
