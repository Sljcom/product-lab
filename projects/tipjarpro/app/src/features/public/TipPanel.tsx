"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DollarSign, X, Loader2, Heart } from "lucide-react";
import clsx from "clsx";

const QUICK_AMOUNTS = [5, 10, 25, 50];

interface TipPanelProps {
  creatorSlug: string;
  creatorName: string;
  onClose: () => void;
}

type Step = "amount" | "details" | "processing" | "done";

export default function TipPanel({ creatorSlug, creatorName, onClose }: TipPanelProps) {
  const [step, setStep] = useState<Step>("amount");
  const [amount, setAmount] = useState<number | "">("");
  const [customAmount, setCustomAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showPublicly, setShowPublicly] = useState(true);

  const selectedAmount = typeof amount === "number" ? amount : parseFloat(customAmount) || 0;

  async function handleSubmit() {
    if (selectedAmount < 1) {
      setError("Minimum tip is $1");
      return;
    }
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    setStep("processing");

    try {
      const res = await fetch("/api/tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          creator_slug: creatorSlug,
          amount_cents: Math.round(selectedAmount * 100),
          supporter_name: name.trim() || null,
          supporter_email: email.trim().toLowerCase(),
          message: message.trim() || null,
          show_publicly: showPublicly,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Payment failed");
      }

      // If the API returns a redirect URL (Stripe checkout), navigate there
      if (data.url) {
        window.location.href = data.url;
        return;
      }

      setStep("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStep("details");
    }
  }

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-lg overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <h2 className="font-semibold text-slate-900 flex items-center gap-2">
          <Heart className="h-4 w-4 text-indigo-500" />
          Send a tip to {creatorName}
        </h2>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close tip panel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {step === "amount" && (
            <motion.div
              key="amount"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <p className="text-sm text-slate-500 mb-4">Choose an amount</p>
              <div className="grid grid-cols-4 gap-2 mb-4">
                {QUICK_AMOUNTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => { setAmount(a); setCustomAmount(""); }}
                    className={clsx(
                      "rounded-xl py-3 text-sm font-semibold border transition-all",
                      amount === a
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                        : "border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
                    )}
                  >
                    ${a}
                  </button>
                ))}
              </div>

              <div className="relative mb-6">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <DollarSign className="h-4 w-4" />
                </span>
                <input
                  type="number"
                  min="1"
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => { setCustomAmount(e.target.value); setAmount(""); }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                />
              </div>

              <button
                onClick={() => {
                  if (selectedAmount < 1) { setError("Minimum is $1"); return; }
                  setError("");
                  setStep("details");
                }}
                disabled={selectedAmount < 1}
                className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-40 transition-colors"
              >
                Continue with ${selectedAmount || "?"}
              </button>
              {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
            </motion.div>
          )}

          {step === "details" && (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between mb-2">
                <button
                  onClick={() => setStep("amount")}
                  className="text-xs text-indigo-600 hover:text-indigo-700"
                >
                  ← Change amount
                </button>
                <span className="font-mono font-bold text-slate-900">${selectedAmount}</span>
              </div>

              <input
                type="text"
                placeholder="Your name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
              />
              <input
                type="email"
                placeholder="Your email *"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
              />
              <textarea
                placeholder="Leave a message (optional)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
              />

              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showPublicly}
                  onChange={(e) => setShowPublicly(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                Show my name publicly on this page
              </label>

              {error && <p className="text-xs text-red-500">{error}</p>}

              <button
                onClick={handleSubmit}
                className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
              >
                Send ${selectedAmount} tip
              </button>

              <p className="text-center text-xs text-slate-400">
                Secured by Stripe. We never store your card details.
              </p>
            </motion.div>
          )}

          {step === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center py-8 gap-3"
            >
              <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
              <p className="text-sm text-slate-600">Processing your tip…</p>
            </motion.div>
          )}

          {step === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center py-8 gap-3 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
                <Heart className="h-7 w-7 text-emerald-500" fill="currentColor" />
              </div>
              <p className="text-lg font-semibold text-slate-900">Thank you!</p>
              <p className="text-sm text-slate-500">
                Your ${selectedAmount} tip has been sent to {creatorName}.
              </p>
              <button
                onClick={onClose}
                className="mt-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                Close
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
