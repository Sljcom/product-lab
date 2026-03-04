import { useState, useCallback } from "react";

interface TestPersona {
  label: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

const TEST_PERSONAS: TestPersona[] = [
  { label: "Alice — Standard User", email: "alice@example.com", password: "TestPass123!", firstName: "Alice", lastName: "Test" },
  { label: "Bob — Power User", email: "bob@example.com", password: "TestPass123!", firstName: "Bob", lastName: "Demo" },
];

function nativeInputValueSetter(el: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype,
    "value",
  )?.set;
  setter?.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
}

const FIELD_MAP: Array<{ patterns: RegExp; key: keyof TestPersona }> = [
  { patterns: /email/i, key: "email" },
  { patterns: /password/i, key: "password" },
  { patterns: /first.?name/i, key: "firstName" },
  { patterns: /last.?name/i, key: "lastName" },
];

function autoFillForms(persona: TestPersona) {
  const inputs = Array.from(
    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]):not([disabled]), textarea:not([disabled])",
    ),
  ).filter((el) => {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });

  inputs.forEach((el) => {
    const searchStr = [el.name, el.id, el.placeholder, el.getAttribute("aria-label")].filter(Boolean).join(" ");
    for (const { patterns, key } of FIELD_MAP) {
      if (patterns.test(searchStr)) {
        nativeInputValueSetter(el, String(persona[key]));
        break;
      }
    }
  });
}

interface CopyBtnProps { value: string }

function CopyBtn({ value }: CopyBtnProps) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1200); }}
      className={`ml-1 rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors ${copied ? "bg-green-600 text-white" : "bg-white/10 text-white/60 hover:bg-white/20"}`}
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export function DevToolsPanel() {
  const isDev = import.meta.env.DEV;
  const [open, setOpen] = useState(false);
  const [persona, setPersona] = useState(0);
  const [filled, setFilled] = useState(false);

  const handleFill = useCallback(() => {
    const p = TEST_PERSONAS[persona];
    if (p) { autoFillForms(p); setFilled(true); setTimeout(() => setFilled(false), 1200); }
  }, [persona]);

  if (!isDev) return null;

  const p = TEST_PERSONAS[persona];

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 right-4 z-[9999] flex size-10 items-center justify-center rounded-full bg-gray-900 text-white shadow-lg ring-1 ring-white/10 hover:scale-105 active:scale-95"
        aria-label="Toggle Dev Tools"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      </button>
      {open && (
        <div className="fixed bottom-16 right-4 z-[9998] w-72 overflow-hidden rounded-xl bg-gray-900 text-white shadow-2xl ring-1 ring-white/10" style={{ maxHeight: "calc(100vh - 5rem)" }}>
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-white/40">Dev Tools</span>
            <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white" aria-label="Close">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          </div>
          <div className="overflow-y-auto p-3 space-y-3" style={{ maxHeight: "350px" }}>
            <div className="flex gap-1">
              {TEST_PERSONAS.map((tp, i) => (
                <button key={i} onClick={() => setPersona(i)} className={`flex-1 rounded-lg py-1.5 text-[10px] font-medium ${persona === i ? "bg-violet-600 text-white" : "bg-white/5 text-white/50 hover:bg-white/10"}`}>
                  {tp.firstName}
                </button>
              ))}
            </div>
            <button onClick={handleFill} className={`w-full rounded-lg py-2 text-xs font-semibold ${filled ? "bg-green-600 text-white" : "bg-violet-600 text-white hover:bg-violet-500"}`}>
              {filled ? "Forms filled!" : "Auto-fill visible forms"}
            </button>
            {p && (
              <div className="rounded-lg bg-white/5 px-3 py-2 space-y-1">
                {[["Email", p.email], ["Password", p.password], ["Name", `${p.firstName} ${p.lastName}`]].map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-[10px] text-white/40">{label}</span>
                    <div className="flex items-center">
                      <span className="font-mono text-[11px] text-white/80">{val}</span>
                      {val && <CopyBtn value={val} />}
                    </div>
                  </div>
                ))}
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
