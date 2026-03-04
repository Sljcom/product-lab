import { Link } from "react-router-dom";
import PlotTwistLogo from "./illustrations/PlotTwistLogo";

function NavBar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-slate-soft/50 bg-midnight/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
        <Link to="/" className="transition-opacity hover:opacity-80" aria-label="PlotTwist — Go to home">
          <PlotTwistLogo className="h-7" />
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/privacy"
            className="text-xs text-lavender hover:text-slate-50 transition-colors"
          >
            Privacy
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
