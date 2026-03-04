"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Menu, User, LogOut, Settings } from "lucide-react";
import Badge from "@/components/ui/Badge";
import { createClient } from "@/lib/supabase/client";

interface TopbarProps {
  brandName?: string;
  plan?: string;
  email?: string;
  onMenuClick: () => void;
}

function Topbar({ brandName, plan = "free", email, onMenuClick }: TopbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  }

  const planBadge =
    plan === "studio" ? "studio" : plan === "pro" ? "pro" : undefined;

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-cloud flex items-center px-4 lg:px-6">
      <button
        onClick={onMenuClick}
        aria-label="Open navigation menu"
        className="lg:hidden p-2 -ml-2 text-slate hover:text-ink"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex-1 flex items-center gap-3 ml-2 lg:ml-0">
        {brandName && (
          <h1 className="text-sm font-medium text-ink truncate">{brandName}</h1>
        )}
        {planBadge && <Badge variant={planBadge}>{plan.charAt(0).toUpperCase() + plan.slice(1)}</Badge>}
      </div>

      {/* Account menu */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          aria-label="Account menu"
          className="flex items-center gap-2 p-2 rounded-button text-slate hover:text-ink hover:bg-mist transition-colors"
        >
          <div className="h-8 w-8 rounded-full bg-forge-blue/10 flex items-center justify-center">
            <User className="h-4 w-4 text-forge-blue" />
          </div>
        </button>

        {menuOpen && (
          <div role="menu" className="absolute right-0 top-full mt-1 w-56 bg-white rounded-card border border-cloud shadow-card-hover py-1 z-50">
            <div className="px-3 py-2 border-b border-cloud">
              <p className="text-sm font-medium text-ink truncate">{email}</p>
              <p className="text-xs text-slate capitalize">{plan} plan</p>
            </div>
            <button
              onClick={() => {
                setMenuOpen(false);
                router.push("/settings");
              }}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm text-charcoal hover:bg-mist transition-colors"
            >
              <Settings className="h-4 w-4" />
              Settings
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm text-error hover:bg-error-light transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Topbar;
