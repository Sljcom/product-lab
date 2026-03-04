import { useState } from "react";
import { Settings, X, User, ChevronDown } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useMixerStore } from "@/stores/useMixerStore";
import { isDemoMode } from "@/lib/supabase";

// Only renders in development mode
const isDev = import.meta.env.DEV;

function DevToolsPanel() {
  const [open, setOpen] = useState(false);
  const { setUser, setPlan, user, plan } = useAuthStore();
  const { loadShelf } = useMixerStore();

  if (!isDev) return null;

  function loginAsTestUser(userPlan: "free" | "pro") {
    setUser({
      id: "test-user-id",
      email: `test-${userPlan}@soundshelf.test`,
      username: `testuser_${userPlan}`,
      displayName: `Test ${userPlan.charAt(0).toUpperCase() + userPlan.slice(1)} User`,
      createdAt: new Date().toISOString(),
    });
    setPlan(userPlan);
    setOpen(false);
  }

  function logout() {
    setUser(null);
    setPlan("free");
    setOpen(false);
  }

  function loadTestShelf() {
    loadShelf([
      { id: "rain", volume: 0.7 },
      { id: "coffee-shop", volume: 0.4 },
      { id: "lofi-piano", volume: 0.5 },
    ]);
    setOpen(false);
  }

  return (
    <div className="fixed bottom-20 right-4 z-50">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-lg border border-violet-700/60 bg-violet-950/90 px-3 py-1.5 text-xs font-medium text-violet-300 shadow-lg hover:bg-violet-900/90 transition-colors"
        aria-label="Dev tools"
      >
        <Settings className="size-3.5" />
        DevTools
        <ChevronDown className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute bottom-full right-0 mb-2 w-64 rounded-xl border border-violet-700/40 bg-slate-950/95 backdrop-blur-md p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Dev Tools</span>
            <button
              onClick={() => setOpen(false)}
              className="text-slate-600 hover:text-slate-400"
            >
              <X className="size-3.5" />
            </button>
          </div>

          {/* Current state */}
          <div className="mb-3 rounded-lg bg-slate-900 p-2.5 text-xs space-y-1">
            <p className="text-slate-500">Mode: <span className={isDemoMode ? "text-yellow-400" : "text-green-400"}>{isDemoMode ? "DEMO" : "LIVE"}</span></p>
            <p className="text-slate-500">Auth: <span className="text-slate-300">{user ? `${user.username} (${plan})` : "logged out"}</span></p>
          </div>

          {/* Auth actions */}
          <p className="text-[10px] text-slate-600 uppercase tracking-wider mb-1.5">Test accounts</p>
          <div className="space-y-1.5 mb-3">
            <button
              onClick={() => loginAsTestUser("free")}
              className="flex w-full items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 transition-colors"
            >
              <User className="size-3 text-slate-500" />
              Login as Free user
            </button>
            <button
              onClick={() => loginAsTestUser("pro")}
              className="flex w-full items-center gap-2 rounded-lg border border-amber-800/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-400 hover:bg-amber-950/50 transition-colors"
            >
              <User className="size-3 text-amber-500" />
              Login as Pro user
            </button>
            {user && (
              <button
                onClick={logout}
                className="w-full rounded-lg border border-red-800/30 bg-red-950/20 px-3 py-2 text-xs text-red-400 hover:bg-red-950/40 transition-colors"
              >
                Log out
              </button>
            )}
          </div>

          {/* Mixer shortcuts */}
          <p className="text-[10px] text-slate-600 uppercase tracking-wider mb-1.5">Quick actions</p>
          <button
            onClick={loadTestShelf}
            className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 transition-colors"
          >
            Load test shelf (rain + café + lo-fi)
          </button>
        </div>
      )}
    </div>
  );
}

export default DevToolsPanel;
