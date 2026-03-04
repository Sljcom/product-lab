import { Link } from "react-router-dom";
import Logo from "./Logo";
import { reopenCookieConsent } from "./CookieConsent";

function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Logo className="h-6" iconOnly />
          <p className="text-sm text-text-muted">
            Built for designers & developers
          </p>
        </div>
        <nav className="flex gap-6 text-sm text-text-secondary">
          <Link
            to="/privacy"
            className="transition-colors hover:text-text-primary"
          >
            Privacy
          </Link>
          <Link
            to="/daily"
            className="transition-colors hover:text-text-primary"
          >
            Daily Palette
          </Link>
          <button
            onClick={reopenCookieConsent}
            className="transition-colors hover:text-text-primary"
          >
            Cookie Settings
          </button>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
