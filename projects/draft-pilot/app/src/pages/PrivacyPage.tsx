import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '@/components/Logo'

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
        <Logo className="h-7" />
        <Link to="/" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors">
          <ArrowLeft size={14} />
          Back
        </Link>
      </nav>

      <article className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="mb-8 font-editor text-3xl font-bold text-charcoal">Privacy Policy</h1>

        <div className="space-y-6 text-slate-600 leading-relaxed">
          <p className="text-lg font-medium text-charcoal">
            DraftPilot is built with privacy as its core principle. Your writing never leaves your browser.
          </p>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-charcoal">What we collect</h2>
            <p><strong>Nothing.</strong> DraftPilot performs all text analysis locally in your browser using JavaScript. No text, documents, or writing data is ever sent to a server.</p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-charcoal">Data storage</h2>
            <p>Your documents are saved to your browser&apos;s <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm font-mono">localStorage</code>. This data stays on your device and is never transmitted anywhere. You can clear it at any time by clearing your browser data or using the delete function in the app.</p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-charcoal">Cookies</h2>
            <p>DraftPilot uses <strong>no cookies</strong>. We don&apos;t use analytics, tracking pixels, or any third-party scripts that set cookies. Your theme preference is stored in localStorage, which is not a cookie.</p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-charcoal">Third-party services</h2>
            <p>DraftPilot does not integrate with any third-party analytics, advertising, or tracking services. The only external resources loaded are open-source font files (Inter, Literata, JetBrains Mono) bundled with the app.</p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-charcoal">Data export & deletion</h2>
            <p>You can export your documents as plain text or Markdown at any time using the export button. To delete your data, delete individual documents within the app or clear your browser&apos;s localStorage for this site.</p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-charcoal">Children&apos;s privacy</h2>
            <p>DraftPilot does not knowingly collect any information from anyone, including children under the age of 13. Since no data is collected or transmitted, there is no risk of children&apos;s data being stored or shared.</p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-charcoal">Changes to this policy</h2>
            <p>If this privacy policy changes, we will update this page. Since we collect no data, changes are unlikely.</p>
          </section>

          <p className="pt-4 text-sm text-slate-400">Last updated: February 2026</p>
        </div>
      </article>
    </div>
  )
}
