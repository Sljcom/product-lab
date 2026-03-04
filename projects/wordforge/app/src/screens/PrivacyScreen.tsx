import { motion } from 'framer-motion'
import { Logo } from '@/components/Logo'
import { ArrowLeft } from 'lucide-react'

interface PrivacyScreenProps {
  onBack: () => void
}

export function PrivacyScreen({ onBack }: PrivacyScreenProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center gap-3 px-4 py-3 border-b border-[#E7E5E4] bg-parchment sticky top-0 z-30">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-semibold text-stone-500 hover:text-stone-700 transition-colors"
          aria-label="Go back"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <Logo size="sm" />
      </header>

      <main className="flex-1 max-w-2xl mx-auto px-6 py-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1
            className="text-2xl font-bold mb-1"
            style={{ fontFamily: "'Playfair Display', serif", color: '#1C1917' }}
          >
            Privacy Policy
          </h1>
          <p
            className="text-sm mb-8"
            style={{ color: '#78716C', fontFamily: "'DM Sans', sans-serif" }}
          >
            Last updated: February 17, 2026
          </p>

          {[
            {
              title: 'What We Collect',
              body: `WordForge collects the minimum data necessary to operate the game. Specifically:

• Your game score, word count, and display name if you voluntarily submit to the leaderboard
• Your cookie consent preference (stored in localStorage)
• Your game state for the current day (stored in localStorage to prevent replaying today's puzzle)
• Your streak count and personal best score (stored in localStorage)

We do NOT collect: email addresses, passwords, location data, advertising identifiers, or any data that could be used to identify you as an individual without your knowledge.`,
            },
            {
              title: 'Cookies & Local Storage',
              body: `WordForge uses localStorage (not traditional cookies) exclusively for functional game state:

• Game completion status for today's puzzle
• Your daily streak count and personal best score
• Your leaderboard nickname preference
• Your cookie consent decision

This data never leaves your device unless you voluntarily submit your score to the leaderboard. We do not use tracking cookies, advertising cookies, or third-party analytics.`,
            },
            {
              title: 'Leaderboard',
              body: `If you choose to submit your score to the daily leaderboard, the following data is stored on our servers (Supabase, hosted in the EU):

• Your chosen display name (can be anything — we recommend not using your real name)
• Your score for that day's puzzle
• The puzzle number
• The timestamp of submission

This data is publicly visible on the leaderboard. You can use any nickname you choose. We retain leaderboard data for 90 days, after which it is automatically deleted.`,
            },
            {
              title: 'Third-Party Services',
              body: `WordForge uses Supabase for leaderboard storage. Supabase is GDPR-compliant and data is stored in EU data centers. We do not use Google Analytics, Facebook Pixel, or any other advertising or tracking services.`,
            },
            {
              title: 'Your Rights (GDPR)',
              body: `If you are in the EU or UK, you have the right to:

• Access the data we hold about you (leaderboard entries under your nickname)
• Delete your data — email us and we will remove your leaderboard entries
• Restrict processing — you can choose not to submit to the leaderboard
• Withdraw consent — change your cookie preferences at any time by clearing localStorage in your browser settings

For requests, contact: privacy@wordforge.app`,
            },
            {
              title: 'Data Retention',
              body: `Leaderboard data: 90 days, then automatically purged.
LocalStorage data: Stays on your device until you clear your browser data.
We do not back up or archive leaderboard data beyond 90 days.`,
            },
            {
              title: 'Children',
              body: `WordForge does not knowingly collect data from children under 13. The game contains no COPPA-regulated features.`,
            },
            {
              title: 'Changes to This Policy',
              body: `We will update this page if our privacy practices change. Significant changes will be announced on the game's home screen.`,
            },
          ].map(section => (
            <div key={section.title} className="mb-8">
              <h2
                className="text-base font-bold mb-2"
                style={{ fontFamily: "'Playfair Display', serif", color: '#1C1917' }}
              >
                {section.title}
              </h2>
              <p
                className="text-sm leading-relaxed whitespace-pre-line"
                style={{ color: '#44403C', fontFamily: "'DM Sans', sans-serif" }}
              >
                {section.body}
              </p>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  )
}
