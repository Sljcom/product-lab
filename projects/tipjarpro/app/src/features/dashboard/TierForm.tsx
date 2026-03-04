"use client";

import { useState } from "react";
import { Plus, X, Loader2 } from "lucide-react";
import clsx from "clsx";

interface TierFormData {
  name: string;
  description: string;
  price: number | "";
  benefits: string[];
}

interface TierFormProps {
  initialData?: Partial<TierFormData>;
  onSubmit: (data: TierFormData) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
  isLoading?: boolean;
}

export default function TierForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Create tier",
  isLoading = false,
}: TierFormProps) {
  const [name, setName] = useState(initialData?.name ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [price, setPrice] = useState<number | "">(initialData?.price ?? "");
  const [benefits, setBenefits] = useState<string[]>(
    initialData?.benefits && initialData.benefits.length > 0 ? initialData.benefits : [""]
  );
  const [error, setError] = useState("");

  function addBenefit() {
    if (benefits.length >= 6) return;
    setBenefits([...benefits, ""]);
  }

  function removeBenefit(i: number) {
    setBenefits(benefits.filter((_, idx) => idx !== i));
  }

  function updateBenefit(i: number, value: string) {
    const updated = [...benefits];
    updated[i] = value;
    setBenefits(updated);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim()) { setError("Tier name is required"); return; }
    if (!price || price < 2 || price > 500) {
      setError("Price must be between $2 and $500");
      return;
    }

    const cleanBenefits = benefits.map((b) => b.trim()).filter(Boolean);

    try {
      await onSubmit({ name: name.trim(), description: description.trim(), price, benefits: cleanBenefits });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save tier");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Tier name *
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Coffee Supporter"
          maxLength={80}
          required
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Monthly price ($) *
        </label>
        <input
          type="number"
          min="2"
          max="500"
          step="1"
          value={price}
          onChange={(e) => setPrice(e.target.value ? parseFloat(e.target.value) : "")}
          placeholder="e.g. 5"
          required
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What's special about this tier?"
          rows={2}
          maxLength={300}
          className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm font-medium text-slate-700">Benefits</label>
          <span className="text-xs text-slate-400">{benefits.length}/6</span>
        </div>
        <div className="space-y-2">
          {benefits.map((b, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="text"
                value={b}
                onChange={(e) => updateBenefit(i, e.target.value)}
                placeholder={`Benefit ${i + 1}`}
                maxLength={120}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
              />
              {benefits.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeBenefit(i)}
                  className="rounded-lg p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                  aria-label="Remove benefit"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
        {benefits.length < 6 && (
          <button
            type="button"
            onClick={addBenefit}
            className="mt-2 flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Add benefit
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className={clsx(
            "flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors",
            isLoading && "opacity-60 cursor-not-allowed"
          )}
        >
          {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
