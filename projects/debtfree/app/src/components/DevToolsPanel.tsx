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
 * and NEXT_PUBLIC_DEV_TOOLS / VITE_DEV_TOOLS is not explicitly 'true'.
 */

'use client';

import { useState, useCallback } from 'react';

// ─── Test Data ────────────────────────────────────────────────────────────────

interface TestPersona {
  label: string;
  emoji: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  bio: string;
  username: string;
  website: string;
  company: string;
}

const TEST_PERSONAS: TestPersona[] = [
  {
    label: 'Alice — Standard User',
    emoji: '👩',
    email: 'alice@example.com',
    password: 'TestPass123!',
    firstName: 'Alice',
    lastName: 'Test',
    username: 'alice_test',
    phone: '+15550000001',
    dateOfBirth: '1990-01-15',
    address: '123 Main Street',
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    country: 'US',
    bio: 'Just a regular test user who loves good software.',
    website: 'https://alice.example.com',
    company: 'Acme Corp',
  },
  {
    label: 'Bob — Admin User',
    emoji: '👨',
    email: 'bob@example.com',
    password: 'TestPass123!',
    firstName: 'Bob',
    lastName: 'Demo',
    username: 'bob_demo',
    phone: '+15550000002',
    dateOfBirth: '1985-06-20',
    address: '456 Oak Avenue',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'US',
    bio: 'Power user and admin. Has access to everything.',
    website: 'https://bob.example.com',
    company: 'Demo Inc',
  },
  {
    label: 'Carol — Premium User',
    emoji: '👩‍💼',
    email: 'carol@example.com',
    password: 'TestPass123!',
    firstName: 'Carol',
    lastName: 'Smith',
    username: 'carol_smith',
    phone: '+15550000003',
    dateOfBirth: '1995-03-08',
    address: '789 Pine Road',
    city: 'Austin',
    state: 'TX',
    zip: '73301',
    country: 'US',
    bio: 'Premium subscriber testing all paid features.',
    website: 'https://carol.example.com',
    company: 'Smith LLC',
  },
];

interface StripeCard {
  label: string;
  number: string;
  exp: string;
  cvc: string;
  zip: string;
  note: string;
}

const STRIPE_CARDS: StripeCard[] = [
  { label: 'Visa — Success', number: '4242 4242 4242 4242', exp: '12/28', cvc: '123', zip: '94102', note: 'Always succeeds' },
  { label: 'Mastercard', number: '5555 5555 5555 4444', exp: '12/28', cvc: '123', zip: '94102', note: 'Always succeeds' },
  { label: 'Amex', number: '3782 822463 10005', exp: '12/28', cvc: '1234', zip: '94102', note: 'Always succeeds' },
  { label: 'Decline — Generic', number: '4000 0000 0000 0002', exp: '12/28', cvc: '123', zip: '94102', note: 'Always declined' },
  { label: 'Decline — Insufficient', number: '4000 0000 0000 9995', exp: '12/28', cvc: '123', zip: '94102', note: 'Insufficient funds' },
  { label: '3D Secure required', number: '4000 0025 0000 3155', exp: '12/28', cvc: '123', zip: '94102', note: 'Triggers 3DS flow' },
  { label: '3D Secure — fails', number: '4000 0000 0000 3220', exp: '12/28', cvc: '123', zip: '94102', note: '3DS fails after auth' },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Sets a value on an <input> or <textarea> in a way that triggers
 * React's synthetic onChange event (works with controlled components).
 */
function nativeInputValueSetter(el: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype,
    'value',
  )?.set;
  nativeInputValueSetter?.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

/** Maps common input name/id/placeholder patterns to persona field keys. */
const FIELD_MAP: Array<{ patterns: RegExp; key: keyof TestPersona }> = [
  { patterns: /first.?name|given.?name|fname/i, key: 'firstName' },
  { patterns: /last.?name|family.?name|surname|lname/i, key: 'lastName' },
  { patterns: /full.?name|your.?name|^name$/i, key: 'firstName' }, // fills firstName + ' ' + lastName below
  { patterns: /email/i, key: 'email' },
  { patterns: /phone|mobile|cell/i, key: 'phone' },
  { patterns: /password|passwd/i, key: 'password' },
  { patterns: /user.?name|handle|slug/i, key: 'username' },
  { patterns: /dob|date.?of.?birth|birthdate|birthday/i, key: 'dateOfBirth' },
  { patterns: /address|street/i, key: 'address' },
  { patterns: /city|town/i, key: 'city' },
  { patterns: /state|province|region/i, key: 'state' },
  { patterns: /zip|postal/i, key: 'zip' },
  { patterns: /country/i, key: 'country' },
  { patterns: /bio|about|description/i, key: 'bio' },
  { patterns: /website|url|homepage/i, key: 'website' },
  { patterns: /company|organization|org/i, key: 'company' },
];

function autoFillForms(persona: TestPersona) {
  const inputs = Array.from(
    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      'input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]):not([disabled]), textarea:not([disabled])',
    ),
  ).filter((el) => {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0; // visible only
  });

  inputs.forEach((el) => {
    const searchStr = [el.name, el.id, el.placeholder, el.getAttribute('aria-label'), el.getAttribute('autocomplete')]
      .filter(Boolean)
      .join(' ');

    for (const { patterns, key } of FIELD_MAP) {
      if (patterns.test(searchStr)) {
        // "full name" fields get firstName + lastName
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
    // fallback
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
  className?: string;
}

function CopyButton({ value, className = '' }: CopyButtonProps) {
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
      } ${className}`}
      title={`Copy: ${value}`}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

interface DataRowProps {
  label: string;
  value: string;
}

function DataRow({ label, value }: DataRowProps) {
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
  // Safety: never render in production
  const isDev =
    process.env.NODE_ENV === 'development' ||
    // For Next.js public env var:
    process.env.NEXT_PUBLIC_DEV_TOOLS === 'true' ||
    // For Vite:
    (typeof import.meta !== 'undefined' && (import.meta as Record<string, unknown>).env &&
      ((import.meta as { env: Record<string, string> }).env.VITE_DEV_TOOLS === 'true' ||
        (import.meta as { env: Record<string, string> }).env.MODE === 'development'));

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('personas');
  const [selectedPersona, setSelectedPersona] = useState(0);
  const [fillFeedback, setFillFeedback] = useState(false);

  if (!isDev) return null;

  const persona = TEST_PERSONAS[selectedPersona];

  function handleFill() {
    autoFillForms(persona);
    setFillFeedback(true);
    setTimeout(() => setFillFeedback(false), 1500);
  }

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 right-4 z-[9999] flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-white shadow-lg ring-1 ring-white/10 transition-transform hover:scale-105 active:scale-95"
        title="Dev Tools"
        aria-label="Toggle Dev Tools"
      >
        {/* Wrench icon (inline SVG — no emoji, no external lib required) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={open ? 'rotate-90 transition-transform' : 'transition-transform'}
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      </button>

      {/* Panel */}
      {open && (
        <div
          className="fixed bottom-16 right-4 z-[9998] flex w-80 flex-col overflow-hidden rounded-xl bg-gray-900 shadow-2xl ring-1 ring-white/10"
          style={{ maxHeight: 'calc(100vh - 5rem)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/40">Dev Tools</span>
            <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white" aria-label="Close">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-white/10">
            {(['personas', 'stripe', 'misc'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-1.5 text-[11px] font-medium capitalize transition-colors ${
                  tab === t ? 'border-b-2 border-violet-500 text-white' : 'text-white/40 hover:text-white/70'
                }`}
              >
                {t === 'personas' ? 'Test Users' : t === 'stripe' ? 'Stripe' : 'Misc'}
              </button>
            ))}
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto p-3 text-white" style={{ maxHeight: '420px' }}>

            {/* ── Personas tab ── */}
            {tab === 'personas' && (
              <div className="space-y-3">
                {/* Persona selector */}
                <div className="flex gap-1">
                  {TEST_PERSONAS.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedPersona(i)}
                      className={`flex-1 rounded-lg py-1.5 text-[10px] font-medium transition-colors ${
                        selectedPersona === i
                          ? 'bg-violet-600 text-white'
                          : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {p.firstName}
                    </button>
                  ))}
                </div>

                {/* Selected persona label */}
                <p className="text-center text-[10px] text-white/30">{persona.label}</p>

                {/* Auto-fill button */}
                <button
                  onClick={handleFill}
                  className={`w-full rounded-lg py-2 text-xs font-semibold transition-colors ${
                    fillFeedback ? 'bg-green-600 text-white' : 'bg-violet-600 text-white hover:bg-violet-500'
                  }`}
                >
                  {fillFeedback ? 'Forms filled!' : 'Auto-fill visible forms'}
                </button>

                {/* Individual fields */}
                <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
                  <DataRow label="Email" value={persona.email} />
                  <DataRow label="Password" value={persona.password} />
                  <DataRow label="First name" value={persona.firstName} />
                  <DataRow label="Last name" value={persona.lastName} />
                  <DataRow label="Full name" value={`${persona.firstName} ${persona.lastName}`} />
                  <DataRow label="Username" value={persona.username} />
                  <DataRow label="Phone" value={persona.phone} />
                  <DataRow label="DOB" value={persona.dateOfBirth} />
                  <DataRow label="Address" value={persona.address} />
                  <DataRow label="City" value={persona.city} />
                  <DataRow label="State" value={persona.state} />
                  <DataRow label="ZIP" value={persona.zip} />
                  <DataRow label="Country" value={persona.country} />
                  <DataRow label="Company" value={persona.company} />
                  <DataRow label="Website" value={persona.website} />
                </div>
              </div>
            )}

            {/* ── Stripe tab ── */}
            {tab === 'stripe' && (
              <div className="space-y-2">
                <p className="text-[10px] text-white/30">Use any future expiry, e.g. 12/28, and any 3-digit CVC.</p>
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
                      <DataRow label="ZIP" value={card.zip} />
                    </div>
                  </div>
                ))}
                <p className="mt-2 text-center text-[10px] text-white/20">
                  Full list: stripe.com/docs/testing
                </p>
              </div>
            )}

            {/* ── Misc tab ── */}
            {tab === 'misc' && (
              <div className="space-y-3">
                {/* Supabase local */}
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/30">Supabase Local</p>
                  <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
                    <DataRow label="URL" value="http://127.0.0.1:54321" />
                    <DataRow label="Studio" value="http://127.0.0.1:54323" />
                    <DataRow label="Inbucket" value="http://127.0.0.1:54324" />
                    <p className="mt-1 text-[10px] text-white/30">
                      Run <code className="font-mono text-violet-400">supabase status</code> for keys
                    </p>
                  </div>
                </div>

                {/* Common test strings */}
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/30">Misc Test Data</p>
                  <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
                    <DataRow label="UUID" value="00000000-0000-0000-0000-000000000001" />
                    <DataRow label="URL" value="https://example.com" />
                    <DataRow label="Image URL" value="https://picsum.photos/400/300" />
                    <DataRow label="Lorem (short)" value="Lorem ipsum dolor sit amet." />
                    <DataRow
                      label="Lorem (long)"
                      value="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                    />
                    <DataRow label="IPv4" value="192.168.1.100" />
                    <DataRow label="Color hex" value="#7C3AED" />
                    <DataRow label="Latitude" value="37.7749" />
                    <DataRow label="Longitude" value="-122.4194" />
                  </div>
                </div>

                {/* Keyboard shortcuts hint */}
                <div className="rounded-lg bg-white/5 px-3 py-2">
                  <p className="text-[10px] text-white/30">
                    Supabase email testing: check <span className="font-mono text-violet-400">:54324</span> (Inbucket) for signup confirmation emails.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer badge */}
          <div className="border-t border-white/10 px-3 py-1.5 text-center">
            <span className="text-[10px] text-white/20">DEV ONLY — hidden in production</span>
          </div>
        </div>
      )}
    </>
  );
}
