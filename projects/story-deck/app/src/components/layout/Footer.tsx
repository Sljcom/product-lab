import { Link } from "react-router-dom";
import Logo from "@/components/illustrations/Logo";

function Footer() {
  return (
    <footer className="border-t border-aged bg-cream mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo className="h-7" />
        <div className="flex items-center gap-6 text-sm text-sepia font-sans">
          <Link to="/privacy" className="hover:text-amber-story transition-colors">
            Privacy Policy
          </Link>
          <Link to="/upgrade" className="hover:text-amber-story transition-colors">
            Pricing
          </Link>
          <a
            href="mailto:hello@storydeck.app"
            className="hover:text-amber-story transition-colors"
          >
            Contact
          </a>
        </div>
        <p className="text-xs text-sepia-light font-sans">
          &copy; {new Date().getFullYear()} StoryDeck
        </p>
      </div>
    </footer>
  );
}

export default Footer;
