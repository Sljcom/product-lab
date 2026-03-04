import { useState } from 'react';
import { Terminal, X, ChevronUp } from 'lucide-react';

const isDev = import.meta.env.DEV;

const TEST_EMAILS = [
  { label: 'Free user', email: 'free@test.com', password: 'testpass123' },
  { label: 'Pro user', email: 'pro@test.com', password: 'testpass123' },
];

const LOCAL_SUPABASE = {
  url: import.meta.env.VITE_SUPABASE_URL ?? 'http://localhost:54321',
  anon: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '(not set)',
};

export function DevToolsPanel() {
  const [open, setOpen] = useState(false);

  if (!isDev) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[200]">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-lg bg-pb-surface border border-pb-border px-3 py-2 text-xs text-pb-muted hover:text-pb-body shadow-lg transition-colors"
      >
        <Terminal size={12} />
        DevTools
        <ChevronUp size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute bottom-10 left-0 w-72 rounded-xl border border-pb-border bg-pb-surface shadow-2xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-pb-heading">Dev Tools</span>
            <button onClick={() => setOpen(false)} className="text-pb-muted hover:text-pb-body">
              <X size={14} />
            </button>
          </div>

          <div>
            <p className="text-xs font-medium text-pb-muted mb-2">Test Accounts</p>
            <div className="space-y-1">
              {TEST_EMAILS.map((u) => (
                <div key={u.email} className="rounded-md bg-pb-bg px-3 py-2 text-xs">
                  <p className="text-pb-body font-medium">{u.label}</p>
                  <p className="text-pb-muted">{u.email} / {u.password}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-pb-muted mb-2">Supabase (local)</p>
            <div className="rounded-md bg-pb-bg px-3 py-2 text-xs space-y-1">
              <p className="text-pb-body">URL: <span className="text-pb-violet-light">{LOCAL_SUPABASE.url}</span></p>
              <p className="text-pb-body break-all">Anon: <span className="text-pb-muted">{LOCAL_SUPABASE.anon.slice(0, 30)}...</span></p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-pb-muted mb-1">Quick Actions</p>
            <button
              onClick={() => { localStorage.removeItem('pb_prompts'); window.location.reload(); }}
              className="w-full rounded-md bg-pb-error/10 border border-pb-error/30 px-3 py-1.5 text-xs text-pb-error hover:bg-pb-error/20 transition-colors"
            >
              Clear localStorage
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
