import { Link } from "react-router-dom";
import TypeTownLogo from "@/components/icons/TypeTownLogo";

function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-bg">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2">
          <TypeTownLogo className="h-5" />
        </div>
        <div className="flex items-center gap-6 text-sm text-brand-text-secondary">
          <Link to="/privacy" className="hover:text-brand-text transition-colors">
            Privacy
          </Link>
          <a
            href="https://github.com/typetown/typetown"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-text transition-colors"
          >
            GitHub
          </a>
        </div>
        <p className="text-xs text-brand-text-muted">
          &copy; {new Date().getFullYear()} TypeTown
        </p>
      </div>
    </footer>
  );
}

export default Footer;
