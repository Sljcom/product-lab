import { Link } from "react-router-dom";
import { LinkDropLogo } from "@/components/illustrations/LinkDropLogo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <LinkDropLogo className="opacity-60" />
        <div className="flex gap-6 text-sm text-text-secondary">
          <Link
            to="/privacy"
            className="transition-colors hover:text-text-primary"
          >
            Privacy Policy
          </Link>
          <Link
            to="/explore"
            className="transition-colors hover:text-text-primary"
          >
            Explore
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text-primary"
          >
            GitHub
          </a>
        </div>
        <p className="text-xs text-text-tertiary">
          &copy; {new Date().getFullYear()} LinkDrop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
