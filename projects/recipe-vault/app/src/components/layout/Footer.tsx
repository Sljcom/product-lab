import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-brand-border py-8 mt-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-brand-text-muted">
        <p>Built with RecipeVault</p>
        <Link to="/privacy" className="hover:text-brand-text-secondary no-underline">
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
