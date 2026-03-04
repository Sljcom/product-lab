import { Link } from "react-router-dom";
import { APP_NAME } from "@/lib/constants";

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <nav className="flex gap-6">
            <Link to="/privacy" className="text-sm text-gray-500 hover:text-gray-700">
              Privacy Policy
            </Link>
            <Link to="/browse" className="text-sm text-gray-500 hover:text-gray-700">
              Browse Quizzes
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
