import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-soil-100 bg-parchment py-4">
      <div className="mx-auto max-w-5xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-soil-400">
        <span style={{ fontFamily: "Nunito, sans-serif" }}>
          &copy; 2026 FarmStack — No energy timers. Ever.
        </span>
        <div className="flex gap-4">
          <Link to="/about" className="hover:text-soil-600 transition-colors">About</Link>
          <Link to="/privacy" className="hover:text-soil-600 transition-colors">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
