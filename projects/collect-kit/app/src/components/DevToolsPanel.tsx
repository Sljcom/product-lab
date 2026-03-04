/**
 * DevToolsPanel — Development-only floating toolbar
 * Adapted for Vite/React (no 'use client' directive).
 * Renders null in production.
 */

import { useState, useCallback } from 'react';

interface TestPersona {
  label: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  username: string;
}

const TEST_PERSONAS: TestPersona[] = [
  {
    label: 'Marcus — Card Collector',
    email: 'marcus@example.com',
    password: 'TestPass123!',
    firstName: 'Marcus',
    lastName: 'Chen',
    username: 'marcus_cards',
  },
  {
    label: 'Sarah — Vinyl Collector',
    email: 'sarah@example.com',
    password: 'TestPass123!',
    firstName: 'Sarah',
    lastName: 'Miller',
    username: 'wax_collector',
  },
  {
    label: 'Tyler — Sneakerhead',
    email: 'tyler@example.com',
    password: 'TestPass123!',
    firstName: 'Tyler',
    lastName: 'Kim',
    username: 'sole_archive',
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
  { patterns: /email/i, key: 'email' },
  { patterns: /password|passwd/i, key: 'password' },
  { patterns: /user.?name|handle|slug/i, key: 'username' },
  { patterns: /first.?name|given.?name|fname/i, key: 'firstName' },
  { patterns: /last.?name|family.?name|lname/i, key: 'lastName' },
  { patterns: /full.?name|your.?name|^name$/i, key: 'firstName' },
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
        const value = /full.?name|your.?name|^name/i.test(searchStr)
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

export function DevToolsPanel() {
  const isDev = import.meta.env.MODE === 'development' || import.meta.env.VITE_DEV_TOOLS === 'true';

  const [open, setOpen] = useState(false);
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
        <div className="fixed bottom-16 right-4 z-[9998] flex w-72 flex-col overflow-hidden rounded-xl bg-gray-900 shadow-2xl ring-1 ring-white/10" style={{ maxHeight: 'calc(100vh - 5rem)' }}>
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/40">Dev Tools</span>
            <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white" aria-label="Close">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          </div>

          <div className="overflow-y-auto p-3 text-white space-y-3" style={{ maxHeight: '380px' }}>
            <div className="flex gap-1">
              {TEST_PERSONAS.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedPersona(i)}
                  className={`flex-1 rounded-lg py-1.5 text-[10px] font-medium transition-colors ${
                    selectedPersona === i ? 'bg-violet-600 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'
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
                fillFeedback ? 'bg-green-600 text-white' : 'bg-violet-600 text-white hover:bg-violet-500'
              }`}
            >
              {fillFeedback ? 'Forms filled!' : 'Auto-fill visible forms'}
            </button>
            <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
              <DataRow label="Email" value={persona.email} />
              <DataRow label="Password" value={persona.password} />
              <DataRow label="Username" value={persona.username} />
              <DataRow label="Name" value={`${persona.firstName} ${persona.lastName}`} />
            </div>

            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/30">Supabase Local</p>
              <div className="rounded-lg bg-white/5 px-3 py-2 space-y-0.5">
                <DataRow label="URL" value="http://127.0.0.1:54321" />
                <DataRow label="Studio" value="http://127.0.0.1:54323" />
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 px-3 py-1.5 text-center">
            <span className="text-[10px] text-white/20">DEV ONLY — hidden in production</span>
          </div>
        </div>
      )}
    </>
  );
}
