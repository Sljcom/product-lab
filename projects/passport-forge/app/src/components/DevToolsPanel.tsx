/**
 * DevToolsPanel — Development-only floating toolbar
 *
 * Drop this file into `components/DevToolsPanel.tsx` in any project.
 * Add <DevToolsPanel /> at the bottom of the root layout — it self-hides in production.
 *
 * Features:
 *  - Auto-fills visible form inputs with one click (persona-based)
 *  - Copy-to-clipboard for individual values
 *  - Stripe test card reference sheet
 *  - Supabase local connection info
 *
 * Zero production impact: renders null when NODE_ENV !== 'development'
 * and NEXT_PUBLIC_DEV_TOOLS is not explicitly 'true'.
 */

'use client';

import { useState, useCallback } from 'react';

// ─── Test Data ────────────────────────────────────────────────────────────────

interface TestPersona {
  label: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  brandName: string;
  country: string;
  website: string;
}

const TEST_PERSONAS: TestPersona[] = [
  {
    label: 'Maria — Textile Designer',
    email: 'maria@example.com',
    password: 'TestPass123!',
    firstName: 'Maria',
    lastName: 'Santos',
    phone: '+351910000001',
    brandName: 'Maria Santos Textiles',
    country: 'PT',
    website: 'https://mariasantos.example.com',
  },
  {
    label: 'Lena — Jewelry Maker',
    email: 'lena@example.com',
    password: 'TestPass123!',
    firstName: 'Lena',
    lastName: 'Andersson',
    phone: '+46700000002',
    brandName: 'Lena Silverworks',
    country: 'SE',
    website: 'https://lenasilver.example.com',
  },
  {
    label: 'Jakob — Leather Artisan',
    email: 'jakob@example.com',
    password: 'TestPass123!',
    firstName: 'Jakob',
    lastName: 'Hoffmann',
    phone: '+491500000003',
    brandName: 'Hoffmann Leather Co.',
    country: 'DE',
    website: 'https://hoffmannleather.example.com',
  },
];

interface StripeCard {
  label: string;
  number: string;
  exp: string;
  cvc: string;
  note: string;
}

const STRIPE_CARDS: StripeCard[] = [
  { label: 'Visa Success', number: '4242 4242 4242 4242', exp: '12/28', cvc: '123', note: 'Always succeeds' },
  { label: 'Decline', number: '4000 0000 0000 0002', exp: '12/28', cvc: '123', note: 'Always declined' },
  { label: '3D Secure', number: '4000 0025 0000 3155', exp: '12/28', cvc: '123', note: 'Triggers 3DS' },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function nativeInputValueSetter(el: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  setter?.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

const FIELD_MAP: Array<{ patterns: RegExp; key: keyof TestPersona }> = [
  { patterns: /first.?name|given.?name|fname/i, key: 'firstName' },
  { patterns: /last.?name|family.?name|surname|lname/i, key: 'lastName' },
  { patterns: /full.?name|your.?name|^name$/i, key: 'firstName' },
  { patterns: /email/i, key: 'email' },
  { patterns: /phone|mobile/i, key: 'phone' },
  { patterns: /password|passwd/i, key: 'password' },
  { patterns: /brand/i, key: 'brandName' },
  { patterns: /country/i, key: 'country' },
  { patterns: /website|url/i, key: 'website' },
];

function autoFillForms(persona: TestPersona) {
  const inputs = Array.from(
    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      'input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]):not([disabled]), textarea:not([disabled])',
    ),
  ).filter((el) => {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });

  inputs.forEach((el) => {
    const searchStr = [el.name, el.id, el.placeholder, el.getAttribute('aria-label'), el.getAttribute('autocomplete')]
      .filter(Boolean)
      .join(' ');

    for (const { patterns, key } of FIELD_MAP) {
      if (patterns.test(searchStr)) {
        const value =
          /full.?name|your.?name|^name/i.test(searchStr)
            ? `${persona.firstName} ${persona.lastName}`
            : String(persona[key]);
        nativeInputValueSetter(el, value);
        break;
      }
    }
  });
}

function copyToClipboard(text: string, onCopied: () => void) {
  navigator.clipboard.writeText(text).then(onCopied).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    onCopied();
  });
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface CopyButtonProps {
  value: string;
}

function CopyButton({ value }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const handleCopy = useCallback(() => {
    copyToClipboard(value, () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [value]);
  return (
    <button
      onClick={handleCopy}
      className={`ml-1 rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
        copied ? 'bg-green-600 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
      }`}
      title={`Copy: ${value}`}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 py-0.5">
      <span className="min-w-0 shrink-0 text-[10px] text-white/40">{label}</span>
      <span className="min-w-0 truncate text-right font-mono text-[11px] text-white/80">{value}</span>
      <CopyButton value={value} />
    </div>
  );
}

// ─── Main Panel ───────────────────────────────────────────────────────────────

type Tab = 'personas' | 'stripe' | 'misc';

export function DevToolsPanel() {
  const isDev = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_DEV_TOOLS === 'true';

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('personas');
  const [selectedPersona, setSelectedPersona] = useState(0);
  const [fillFeedback, setFillFeedback] = useState(false);

  if (!isDev) return null;

  const persona = TEST_PERSONAS[selectedPersona];
  if (!persona) return null;

  function handleFill() {
    const p = TEST_PERSONAS[selectedPersona];
    if (p) autoFillForms(p);
    setFillFeedback(true);
    setTimeout(() => setFillFeedback(false), 1500);
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 right-4 z-[9999] flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-white shadow-lg ring-1 ring-white/10 transition-transform hover:scale-105 active:scale-95"
        title="Dev Tools"
        aria-label="Toggle Dev Tools"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={open ? 'rotate-90 transition-transform' : 'transition-transform'}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      </button>

      {open && (
        <div className="fixed bottom-16 right-4 z-[9998] flex w-80 flex-col overflow-hidden rounded-xl bg-gray-900 shadow-2xl ring-1 ring-white/10" style={{ maxHeight: 'calc(100vh - 5rem)' }}>
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/40">Dev Tools</span>
            <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white" aria-label="Close">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="flex border-b border-white/10">
            {(['personas', 'stripe', 'misc'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-1.5 text-[11px] font-medium capitalize transition-colors ${
                  tab === t ? 'border-b-2 border-forge-teal text-white' : 'text-white/40 hover:text-white/70'
                }`}
              >
                {t === 'personas' ? 'Test Users' : t === 'stripe' ? 'Stripe' : 'Misc'}
              </button>
            ))}
          </div>

          <div className="overflow-y-auto p-3 text-white" style={{ maxHeight: '420px' }}>
            {tab === 'personas' && (
              <div className="space-y-3">
                <div className="flex gap-1">
                  {TEST_PERSONAS.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedPersona(i)}
                      className={`flex-1 rounded-lg py-1.5 text-[10px] font-medium transition-colors ${
                        selectedPersona === i ? 'bg-forge-teal text-white' : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {p.firstName}
                    </button>
                  ))}
                </div>
                <p className="text-center text-[10px] text-white/30">{persona.label}</p>
                <button
                  onClick={handleFill}
                  className={`w-full rounded-lg py-2 text-xs font-semibold transition-colors ${
                    fillFeedback ? 'bg-green-600 text-white' : 'bg-forge-teal text-white hover:bg-forge-blue'
                  }`}
                >
                  {fillFeedback ? 'Forms filled!' : 'Auto-fill visible forms'}
                </button>
                <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
                  <DataRow label="Email" value={persona.email} />
                  <DataRow label="Password" value={persona.password} />
                  <DataRow label="Name" value={`${persona.firstName} ${persona.lastName}`} />
                  <DataRow label="Brand" value={persona.brandName} />
                  <DataRow label="Country" value={persona.country} />
                  <DataRow label="Website" value={persona.website} />
                </div>
              </div>
            )}

            {tab === 'stripe' && (
              <div className="space-y-2">
                <p className="text-[10px] text-white/30">Use any future expiry and any CVC.</p>
                {STRIPE_CARDS.map((card, i) => (
                  <div key={i} className="rounded-lg bg-white/5 px-3 py-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-white/80">{card.label}</span>
                      <span className="text-[10px] text-white/30">{card.note}</span>
                    </div>
                    <div className="mt-1 space-y-0.5">
                      <DataRow label="Number" value={card.number} />
                      <DataRow label="Exp" value={card.exp} />
                      <DataRow label="CVC" value={card.cvc} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'misc' && (
              <div className="space-y-3">
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/30">Supabase Local</p>
                  <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
                    <DataRow label="URL" value="http://127.0.0.1:54321" />
                    <DataRow label="Studio" value="http://127.0.0.1:54323" />
                    <DataRow label="Inbucket" value="http://127.0.0.1:54324" />
                  </div>
                </div>
                <div className="rounded-lg bg-white/5 px-3 py-2">
                  <p className="text-[10px] text-white/30">
                    Supabase email testing: check <span className="font-mono text-forge-teal">:54324</span> (Inbucket) for confirmation emails.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 px-3 py-1.5 text-center">
            <span className="text-[10px] text-white/20">DEV ONLY — hidden in production</span>
          </div>
        </div>
      )}
    </>
  );
}
