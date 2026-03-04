import { Link } from "react-router-dom";
import { Logo } from "@/components/icons/Logo";

export function Footer() {
  return (
    <footer className="border-t border-dim bg-charcoal/50 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <Logo variant="wordmark" size="sm" />
        <div className="flex items-center gap-6 text-xs text-ash">
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
        </div>
        <p className="text-xs text-fog">&copy; {new Date().getFullYear()} PixelClash</p>
      </div>
    </footer>
  );
}
