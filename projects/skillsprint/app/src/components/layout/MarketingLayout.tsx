import { Outlet, Link } from "react-router-dom";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function MarketingLayout() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-primary-600"
          >
            <Zap className="size-6 fill-primary-600" />
            <span className="text-xl">SkillSprint</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Log In
              </Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Sign Up Free</Button>
            </Link>
          </div>
        </div>
      </header>
      <Outlet />
      <footer className="border-t border-gray-100 bg-gray-50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-sm text-gray-500 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} SkillSprint</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-gray-700">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gray-700">
              Terms of Service
            </Link>
            <Link to="/pricing" className="hover:text-gray-700">
              Pricing
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
