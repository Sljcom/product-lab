/**
 * DevToolsPanel — Development-only floating toolbar
 */

import { useState, useCallback } from 'react';

interface TestPersona {
  label: string;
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
    bio: 'Just a regular test user.',
    website: 'https://alice.example.com',
    company: 'Acme Corp',
  },
  {
    label: 'Bob — Pro User',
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
    bio: 'Pro subscriber testing premium features.',
    website: 'https://bob.example.com',
    company: 'Demo Inc',
  },
];

function nativeInputValueSetter(el: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype,
    'value',
  )?.set;
  setter?.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

const FIELD_MAP: Array<{ patterns: RegExp; key: keyof TestPersona }> = [
  { patterns: /first.?name|given.?name|fname/i, key: 'firstName' },
  { patterns: /last.?name|family.?name|surname|lname/i, key: 'lastName' },
  { patterns: /full.?name|your.?name|^name$/i, key: 'firstName' },
  { patterns: /email/i, key: 'email' },
  { patterns: /phone|mobile|cell/i, key: 'phone' },
  { patterns: /password|passwd/i, key: 'password' },
  { patterns: /user.?name|handle|slug/i, key: 'username' },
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
    const searchStr = [el.name, el.id, el.placeholder, el.getAttribute('aria-label')]
      .filter(Boolean)
      .join(' ');
    for (const { patterns, key } of FIELD_MAP) {
      if (patterns.test(searchStr)) {
        const value = /full.?name|your.?name|^name/i.test(searchStr)
          ? `${persona.firstName} ${persona.lastName}`
          : String(persona[key]);
        nativeInputValueSetter(el, value);
        break;
      }
    }
  });
}

interface CopyButtonProps {
  value: string;
}

function CopyButton({ value }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }).catch(() => { /* fallback not needed */ });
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

type Tab = 'personas' | 'stripe' | 'misc';

export function DevToolsPanel() {
  const isDev = import.meta.env.DEV || import.meta.env.VITE_DEV_TOOLS === 'true';

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('personas');
  const [selectedPersona, setSelectedPersona] = useState(0);
  const [fillFeedback, setFillFeedback] = useState(false);

  if (!isDev) return null;

  const persona = TEST_PERSONAS[selectedPersona]!;

  function handleFill() {
    autoFillForms(persona);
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
              <button key={t} onClick={() => setTab(t)} className={`flex-1 py-1.5 text-[11px] font-medium capitalize transition-colors ${tab === t ? 'border-b-2 border-violet-500 text-white' : 'text-white/40 hover:text-white/70'}`}>
                {t === 'personas' ? 'Test Users' : t === 'stripe' ? 'Stripe' : 'Misc'}
              </button>
            ))}
          </div>
          <div className="overflow-y-auto p-3 text-white" style={{ maxHeight: '420px' }}>
            {tab === 'personas' && (
              <div className="space-y-3">
                <div className="flex gap-1">
                  {TEST_PERSONAS.map((p, i) => (
                    <button key={i} onClick={() => setSelectedPersona(i)} className={`flex-1 rounded-lg py-1.5 text-[10px] font-medium transition-colors ${selectedPersona === i ? 'bg-violet-600 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}>
                      {p.firstName}
                    </button>
                  ))}
                </div>
                <p className="text-center text-[10px] text-white/30">{persona.label}</p>
                <button onClick={handleFill} className={`w-full rounded-lg py-2 text-xs font-semibold transition-colors ${fillFeedback ? 'bg-green-600 text-white' : 'bg-violet-600 text-white hover:bg-violet-500'}`}>
                  {fillFeedback ? 'Forms filled!' : 'Auto-fill visible forms'}
                </button>
                <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
                  <DataRow label="Email" value={persona.email} />
                  <DataRow label="Password" value={persona.password} />
                  <DataRow label="Name" value={`${persona.firstName} ${persona.lastName}`} />
                </div>
              </div>
            )}
            {tab === 'stripe' && (
              <div className="space-y-2">
                <p className="text-[10px] text-white/30">Stripe test cards — use any future expiry and any CVC.</p>
                <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
                  <DataRow label="Success" value="4242 4242 4242 4242" />
                  <DataRow label="Decline" value="4000 0000 0000 0002" />
                  <DataRow label="3DS" value="4000 0025 0000 3155" />
                </div>
              </div>
            )}
            {tab === 'misc' && (
              <div className="space-y-3">
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/30">Supabase Local</p>
                  <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
                    <DataRow label="URL" value="http://127.0.0.1:54321" />
                    <DataRow label="Studio" value="http://127.0.0.1:54323" />
                  </div>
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
