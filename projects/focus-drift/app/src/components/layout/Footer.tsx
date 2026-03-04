import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-border bg-cream py-6 dark:border-[#2E2E36] dark:bg-[#141418]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 text-center text-xs text-text-muted dark:text-[#9CA3AF]">
        <p>
          FocusDrift — Mix your perfect focus soundscape. Free, private, beautiful.
        </p>
        <div className="flex gap-4">
          <Link to="/stats" className="transition-colors hover:text-text-primary dark:hover:text-[#EDEDEF]">
            Focus Stats
          </Link>
          <Link to="/data" className="transition-colors hover:text-text-primary dark:hover:text-[#EDEDEF]">
            Your Data
          </Link>
          <Link to="/privacy" className="transition-colors hover:text-text-primary dark:hover:text-[#EDEDEF]">
            Privacy Policy
          </Link>
          <span>
            No data collected. Everything stays in your browser.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
