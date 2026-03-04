import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '@/components/Logo'

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-stone-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-4 px-4">
          <Link to="/" className="text-stone-400 hover:text-stone-600 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <Logo size="sm" />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-heading text-3xl font-bold text-stone-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-stone-500">Last updated: February 2026</p>

        <div className="mt-8 space-y-6 text-stone-700 leading-relaxed">
          <section>
            <h2 className="font-heading text-xl font-semibold text-stone-900">What We Collect</h2>
            <p className="mt-2">
              CareCircle collects only the data necessary to provide the caregiving coordination service:
              your name, email address, and the care information you voluntarily enter (medications,
              appointments, notes, tasks). We do not collect health data beyond what you explicitly provide.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-stone-900">How We Use Your Data</h2>
            <p className="mt-2">
              Your data is used exclusively to provide the CareCircle service — coordinating care between
              family members in your circle. We do not sell, rent, or share your personal or health data
              with any third parties. We do not use your data for advertising or marketing to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-stone-900">Data Storage & Security</h2>
            <p className="mt-2">
              Your data is stored securely using Supabase (PostgreSQL) with encryption in transit (HTTPS)
              and at rest. Access is controlled by Row Level Security policies — only members of your care
              circle can see your circle&apos;s data.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-stone-900">Your Rights</h2>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li><strong>Access:</strong> You can view all your data in the app at any time.</li>
              <li><strong>Export:</strong> You can export all your data as JSON from Settings.</li>
              <li><strong>Delete:</strong> You can delete your account and all associated data from Settings.</li>
              <li><strong>Consent:</strong> You can change your cookie preferences at any time.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-stone-900">Cookies</h2>
            <p className="mt-2">
              CareCircle uses only essential cookies for authentication and session management.
              We do not use analytics, marketing, or tracking cookies. No data is shared with
              advertising networks.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-stone-900">Contact</h2>
            <p className="mt-2">
              For privacy questions or data requests, contact us at privacy@carecircle.app.
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
