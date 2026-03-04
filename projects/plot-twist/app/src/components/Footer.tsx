import { Link } from "react-router-dom";
import PlotTwistLogo from "./illustrations/PlotTwistLogo";
import { resetCookieConsent } from "./CookieConsent";

function Footer() {
  return (
    <footer className="border-t border-slate-soft/30 bg-midnight py-8">
      <div className="mx-auto max-w-4xl px-4">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <PlotTwistLogo className="h-6" />
          <div className="flex items-center gap-4 text-xs text-lavender">
            <Link to="/privacy" className="hover:text-slate-50 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-soft">|</span>
            <button
              onClick={resetCookieConsent}
              className="hover:text-slate-50 transition-colors"
            >
              Manage Cookies
            </button>
            <span className="text-slate-soft">|</span>
            <span>No tracking. No accounts. Just fun.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
