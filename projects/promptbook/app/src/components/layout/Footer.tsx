import { Link } from 'react-router-dom';
import { PromptbookLogo } from '@/components/illustrations/Logo';

export function Footer() {
  return (
    <footer className="border-t border-pb-border bg-pb-bg px-4 py-8">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <PromptbookLogo size="sm" variant="full" />
        <div className="flex items-center gap-6 text-sm text-pb-muted">
          <Link to="/pricing" className="hover:text-pb-body transition-colors">Pricing</Link>
          <Link to="/privacy" className="hover:text-pb-body transition-colors">Privacy</Link>
        </div>
        <p className="text-xs text-pb-muted">&copy; {new Date().getFullYear()} Promptbook</p>
      </div>
    </footer>
  );
}
