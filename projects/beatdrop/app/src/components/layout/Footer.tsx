import { Link } from "react-router-dom";
import Logo from "@/components/icons/Logo";

function Footer() {
  return (
    <footer className="border-t border-border bg-bg-primary py-8">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo className="h-6" />
          <nav className="flex items-center gap-6 text-sm text-text-muted">
            <Link to="/pricing" className="hover:text-text-body transition-colors">
              Pricing
            </Link>
            <Link to="/privacy" className="hover:text-text-body transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-text-body transition-colors">
              Terms
            </Link>
          </nav>
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} BeatDrop
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
