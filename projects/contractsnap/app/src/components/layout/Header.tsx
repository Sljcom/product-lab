"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "@/components/illustrations/Logo";

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <Logo size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Features
            </a>
            <a href="#templates" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Templates
            </a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Pricing
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors px-3 py-2"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 transition-colors px-4 py-2 rounded-lg shadow-sm"
            >
              Start Free
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-slate-100">
            <div className="flex flex-col gap-2">
              <a
                href="#features"
                className="text-sm font-medium text-slate-600 px-3 py-2 rounded-lg hover:bg-slate-50"
                onClick={() => setMobileOpen(false)}
              >
                Features
              </a>
              <a
                href="#templates"
                className="text-sm font-medium text-slate-600 px-3 py-2 rounded-lg hover:bg-slate-50"
                onClick={() => setMobileOpen(false)}
              >
                Templates
              </a>
              <a
                href="#pricing"
                className="text-sm font-medium text-slate-600 px-3 py-2 rounded-lg hover:bg-slate-50"
                onClick={() => setMobileOpen(false)}
              >
                Pricing
              </a>
              <div className="flex gap-2 mt-2 px-3">
                <Link
                  href="/login"
                  className="flex-1 text-center text-sm font-medium text-slate-700 border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-50"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="flex-1 text-center text-sm font-medium text-white bg-teal-600 px-4 py-2 rounded-lg hover:bg-teal-700"
                >
                  Start Free
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
