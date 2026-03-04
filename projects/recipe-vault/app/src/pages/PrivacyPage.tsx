import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

const sections = [
  {
    title: 'What We Collect',
    content:
      'RecipeVault collects only the recipe data, meal plans, and grocery lists that you enter. All of this data is stored locally in your browser using IndexedDB. We do not collect personal information, usage analytics, or behavioral data.',
  },
  {
    title: 'Cookies',
    content:
      'We use only essential cookies to store your cookie consent preference. We do not use tracking cookies, advertising cookies, or any third-party cookies. Your consent choice is saved in localStorage so we remember it across sessions.',
  },
  {
    title: 'Local Storage',
    content:
      'Your recipes, meal plans, and grocery lists are stored in IndexedDB within your browser. This storage is strictly functional -- it powers the core features of the app. We do not use local storage for tracking, analytics, or advertising purposes.',
  },
  {
    title: 'Cloud Sync (Pro)',
    content:
      'If you upgrade to RecipeVault Pro, your recipes and meal plans will sync to our servers powered by Supabase (PostgreSQL). You retain full ownership and control of your data. Cloud data is encrypted in transit via HTTPS. You can export or delete your cloud data at any time from Settings.',
  },
  {
    title: 'Your Rights',
    content:
      'You have the right to: export all of your data in JSON format from Settings; delete all of your data (both local and cloud) at any time from Settings; revoke your cookie consent and clear stored preferences; request information about any data we hold about you.',
  },
  {
    title: 'Contact',
    content:
      'If you have questions about this privacy policy or your data, please contact us at recipevault@example.com.',
  },
] as const;

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-brand-text-secondary hover:text-brand-accent transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-brand-accent-light rounded-xl p-2.5">
            <Shield size={24} className="text-brand-accent" />
          </div>
          <div>
            <h1 className="text-3xl font-serif font-bold text-brand-text">
              Privacy Policy
            </h1>
            <p className="text-sm text-brand-text-muted mt-1">
              Last updated: February 2026
            </p>
          </div>
        </div>

        <p className="text-brand-text-secondary mb-10 leading-relaxed">
          RecipeVault is built with privacy at its core. Your recipes are yours
          &mdash; we have no interest in tracking you or selling your data.
          Here is exactly what happens with your information.
        </p>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((section, i) => (
            <section key={i} className="group">
              <h2 className="text-lg font-serif font-semibold text-brand-text mb-2">
                {i + 1}. {section.title}
              </h2>
              <p className="text-brand-text-secondary leading-relaxed text-sm">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        {/* Divider */}
        <hr className="my-10 border-brand-border" />

        <p className="text-xs text-brand-text-muted text-center">
          RecipeVault &mdash; Your recipes, your data, your control.
        </p>
      </div>
    </div>
  );
}
