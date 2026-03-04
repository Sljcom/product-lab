"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, GripVertical, Pencil, Check, X } from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Badge from "@/components/ui/Badge";
import clsx from "clsx";

const tierSchema = z.object({
  name: z.string().min(1, "Tier name required").max(60),
  description: z.string().max(300).optional(),
  price: z.string().refine((v) => parseFloat(v) >= 1, "Minimum $1"),
  benefits: z.array(z.object({ value: z.string() })),
});

type TierFormData = z.infer<typeof tierSchema>;

interface Tier {
  id: string;
  name: string;
  description: string | null;
  price: number;
  benefits: string[];
  is_active: boolean;
  display_order: number;
}

export default function TiersPage() {
  const supabase = createClient();
  const [tiers, setTiers] = useState<Tier[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TierFormData>({
    resolver: zodResolver(tierSchema),
    defaultValues: { benefits: [{ value: "" }] },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "benefits" });

  useEffect(() => {
    loadTiers();
  }, []);

  async function loadTiers() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("tiers")
      .select("*")
      .eq("creator_id", user.id)
      .order("display_order");

    setTiers((data ?? []).map((t) => ({ ...t, benefits: (t.benefits as string[]) ?? [] })));
    setLoading(false);
  }

  async function onSubmit(data: TierFormData) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const benefits = data.benefits.map((b) => b.value).filter(Boolean);
    const payload = {
      name: data.name,
      description: data.description ?? null,
      price: parseFloat(data.price),
      benefits,
      creator_id: user.id,
      display_order: editingId ? undefined : tiers.length,
    };

    if (editingId) {
      const { error } = await supabase.from("tiers").update(payload).eq("id", editingId);
      if (error) { setMessage({ type: "error", text: error.message }); return; }
    } else {
      const { error } = await supabase.from("tiers").insert(payload);
      if (error) { setMessage({ type: "error", text: error.message }); return; }
    }

    setMessage({ type: "success", text: editingId ? "Tier updated!" : "Tier created!" });
    reset({ benefits: [{ value: "" }] });
    setShowForm(false);
    setEditingId(null);
    loadTiers();
    setTimeout(() => setMessage(null), 3000);
  }

  async function toggleActive(tier: Tier) {
    setSavingId(tier.id);
    await supabase.from("tiers").update({ is_active: !tier.is_active }).eq("id", tier.id);
    setSavingId(null);
    loadTiers();
  }

  async function deleteTier(id: string) {
    if (!confirm("Delete this tier? Existing subscribers won't be affected immediately.")) return;
    await supabase.from("tiers").delete().eq("id", id);
    loadTiers();
  }

  function startEdit(tier: Tier) {
    setEditingId(tier.id);
    reset({
      name: tier.name,
      description: tier.description ?? "",
      price: tier.price.toString(),
      benefits: tier.benefits.length > 0 ? tier.benefits.map((v) => ({ value: v })) : [{ value: "" }],
    });
    setShowForm(true);
  }

  function cancelForm() {
    setShowForm(false);
    setEditingId(null);
    reset({ benefits: [{ value: "" }] });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">Support Tiers</h1>
          <p className="text-slate-500 text-sm mt-1">Create monthly support tiers with perks for your supporters</p>
        </div>
        {!showForm && (
          <Button
            onClick={() => { cancelForm(); setShowForm(true); }}
            className="flex items-center gap-2"
          >
            <Plus size={16} aria-hidden="true" />
            New tier
          </Button>
        )}
      </div>

      {message && (
        <div
          role="alert"
          className={clsx(
            "mb-4 px-4 py-3 rounded-xl text-sm font-medium",
            message.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
          )}
        >
          {message.text}
        </div>
      )}

      {/* Create/Edit form */}
      {showForm && (
        <Card className="mb-6 border-indigo-100 bg-indigo-50/30">
          <h2 className="font-display font-semibold text-slate-900 mb-5">
            {editingId ? "Edit tier" : "New tier"}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Tier name"
                placeholder="e.g. Early Supporter, Studio Access"
                error={errors.name?.message}
                {...register("name")}
              />
              <Input
                label="Monthly price"
                type="number"
                min="1"
                step="0.01"
                prefix="$"
                placeholder="5.00"
                error={errors.price?.message}
                {...register("price")}
              />
            </div>
            <Textarea
              label="Description (optional)"
              placeholder="What does this tier include?"
              rows={2}
              charCount={{ current: 0, max: 300 }}
              {...register("description")}
            />
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                Benefits
              </label>
              <div className="space-y-2">
                {fields.map((field, idx) => (
                  <div key={field.id} className="flex gap-2">
                    <input
                      {...register(`benefits.${idx}.value`)}
                      placeholder={`Benefit ${idx + 1}`}
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => remove(idx)}
                      disabled={fields.length === 1}
                      className="p-2 text-slate-400 hover:text-red-500 disabled:opacity-30 transition-colors"
                      aria-label="Remove benefit"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => append({ value: "" })}
                className="mt-2 text-xs text-indigo-600 hover:text-indigo-700 font-medium hover:underline"
              >
                + Add benefit
              </button>
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={isSubmitting}>
                {editingId ? "Save changes" : "Create tier"}
              </Button>
              <Button type="button" variant="secondary" onClick={cancelForm}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Tiers list */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-24 bg-slate-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : tiers.length === 0 && !showForm ? (
        <Card>
          <div className="text-center py-10">
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Plus size={24} className="text-indigo-400" aria-hidden="true" />
            </div>
            <h2 className="font-display font-semibold text-slate-900 mb-1">No tiers yet</h2>
            <p className="text-sm text-slate-500 mb-4 max-w-xs mx-auto">
              Create your first support tier to give supporters a way to back you monthly.
            </p>
            <Button onClick={() => setShowForm(true)} className="flex items-center gap-2 mx-auto">
              <Plus size={16} aria-hidden="true" />
              Create your first tier
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-3" role="list">
          {tiers.map((tier) => (
            <Card key={tier.id} className="flex items-start gap-4" role="listitem">
              <div className="mt-1 text-slate-300 cursor-grab" aria-hidden="true">
                <GripVertical size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-slate-900">{tier.name}</h3>
                  <span className="font-mono text-indigo-600 font-bold text-sm">${tier.price}/mo</span>
                  <Badge variant={tier.is_active ? "emerald" : "default"}>
                    {tier.is_active ? "Active" : "Hidden"}
                  </Badge>
                </div>
                {tier.description && (
                  <p className="text-sm text-slate-500 mt-0.5">{tier.description}</p>
                )}
                {tier.benefits.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5 mt-2" role="list">
                    {tier.benefits.map((b) => (
                      <li key={b} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => startEdit(tier)}
                  className="p-2 text-slate-400 hover:text-indigo-600 transition-colors rounded-lg hover:bg-indigo-50"
                  aria-label="Edit tier"
                >
                  <Pencil size={15} aria-hidden="true" />
                </button>
                <button
                  onClick={() => toggleActive(tier)}
                  disabled={savingId === tier.id}
                  className={clsx(
                    "p-2 transition-colors rounded-lg",
                    tier.is_active
                      ? "text-emerald-500 hover:text-slate-400 hover:bg-slate-50"
                      : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
                  )}
                  aria-label={tier.is_active ? "Hide tier" : "Show tier"}
                >
                  <Check size={15} aria-hidden="true" />
                </button>
                <button
                  onClick={() => deleteTier(tier.id)}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
                  aria-label="Delete tier"
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tiers.length > 0 && (
        <p className="text-xs text-slate-400 text-center mt-6">
          Tiers are displayed on your public page in the order shown above.
        </p>
      )}
    </div>
  );
}
