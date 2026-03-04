import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white py-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-4 text-sm text-slate-500">
        <div className="flex gap-4">
          <Link to="/privacy" className="hover:text-slate-700">
            Privacy Policy
          </Link>
          <span>&middot;</span>
          <span>BoardBuddy &copy; {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
