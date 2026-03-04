"use client";
import { useState, useEffect, useCallback } from "react";
import { Plus, Car, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { SkeletonList } from "@/components/ui/Skeleton";
import { useToast } from "@/stores/toastStore";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency, calculateMileageDeduction } from "@/lib/tax-calc";
import { IRS_MILEAGE_RATES } from "@/lib/irs-rates";
import type { MileageEntry } from "@/types/mileage";
import { EmptyMileage } from "@/components/illustrations/EmptyMileage";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { mileageEntrySchema } from "@/lib/schemas";
import { z } from "zod";

type FormData = z.infer<typeof mileageEntrySchema>;

const COMMON_PURPOSES = [
  "Business - Delivery",
  "Business - Rideshare",
  "Business - Client Visit",
  "Business - Supply Run",
  "Business - Other",
];

export default function MileagePage() {
  const supabase = createClient();
  const toast = useToast();
  const [entries, setEntries] = useState<MileageEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);

  const taxYear = new Date().getFullYear();
  const irsRate = IRS_MILEAGE_RATES[taxYear] ?? 0.70;

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(mileageEntrySchema),
    defaultValues: {
      date: new Date().toISOString().slice(0, 10),
      purpose: "Business - Delivery",
      miles: undefined,
    },
  });

  const fetchData = useCallback(async () => {
    const { data } = await supabase
      .from("mileage_entries")
      .select("*")
      .gte("date", `${taxYear}-01-01`)
      .order("date", { ascending: false });
    setEntries(data ?? []);
    setLoading(false);
  }, [supabase, taxYear]);

  useEffect(() => { void fetchData(); }, [fetchData]);

  const onSubmit = async (data: FormData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { error } = await supabase.from("mileage_entries").insert({ ...data, user_id: user.id });
    if (error) { toast.error("Failed to log mileage."); return; }
    toast.success("Mileage logged!");
    reset({ date: new Date().toISOString().slice(0, 10), purpose: "Business - Delivery" });
    setAddOpen(false);
    void fetchData();
  };

  const deleteEntry = async (id: string) => {
    const { error } = await supabase.from("mileage_entries").delete().eq("id", id);
    if (error) { toast.error("Failed to delete."); return; }
    toast.success("Deleted.");
    void fetchData();
  };

  const totalMiles = entries.reduce((sum, e) => sum + Number(e.miles), 0);
  const totalDeduction = calculateMileageDeduction(totalMiles, taxYear);

  if (loading) return <div className="page-container"><SkeletonList count={4} /></div>;

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mileage</h1>
          <p className="text-sm text-gray-400 mt-0.5">{taxYear} IRS rate: ${irsRate.toFixed(2)}/mile</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setAddOpen(true)}>
          <Plus size={16} /> Log miles
        </Button>
      </div>

      {/* Summary card */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <Card>
          <p className="text-xs text-gray-400 mb-1">Total miles</p>
          <p className="num text-2xl font-bold text-gray-900">{totalMiles.toFixed(1)}</p>
        </Card>
        <Card>
          <p className="text-xs text-gray-400 mb-1">Tax deduction</p>
          <p className="num-income text-2xl font-bold">{formatCurrency(totalDeduction)}</p>
        </Card>
      </div>

      {/* Entries */}
      {entries.length === 0 ? (
        <Card className="text-center py-10">
          <EmptyMileage className="w-48 h-36 mx-auto mb-4" />
          <h2 className="text-base font-semibold text-gray-900 mb-2">No mileage logged yet</h2>
          <p className="text-sm text-gray-500 mb-4">
            Log business miles to get the IRS deduction ({formatCurrency(irsRate)}/mile for {taxYear}).
          </p>
          <Button variant="primary" onClick={() => setAddOpen(true)}><Plus size={16} /> Log first trip</Button>
        </Card>
      ) : (
        <div className="space-y-2" role="list">
          {entries.map((entry) => (
            <div key={entry.id} role="listitem" className="bg-white rounded-xl shadow-card px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-sage-50 flex items-center justify-center shrink-0">
                <Car size={18} className="text-sage" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{Number(entry.miles).toFixed(1)} miles</p>
                <p className="text-xs text-gray-400">{entry.date} · {entry.purpose}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="num-income text-sm font-semibold">{formatCurrency(Number(entry.miles) * irsRate)}</p>
                  <p className="text-xs text-gray-400">deduction</p>
                </div>
                <button onClick={() => deleteEntry(entry.id)} className="text-gray-300 hover:text-expense transition-colors" aria-label="Delete mileage entry">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Mileage Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Log mileage"
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleSubmit(onSubmit)} loading={isSubmitting}>Save</Button>
          </div>
        }
      >
        <form className="space-y-4" onSubmit={e => e.preventDefault()}>
          <Input
            label="Miles driven"
            type="number"
            min="0.1"
            step="0.1"
            placeholder="e.g., 23.5"
            error={errors.miles?.message}
            {...register("miles", { valueAsNumber: true })}
          />
          <Input label="Date" type="date" error={errors.date?.message} {...register("date")} />
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Purpose</label>
            <input
              list="purpose-options"
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:border-sage hover:border-gray-400 transition-colors"
              placeholder="Business - Delivery"
              {...register("purpose")}
            />
            <datalist id="purpose-options">
              {COMMON_PURPOSES.map(p => <option key={p} value={p} />)}
            </datalist>
            {errors.purpose && <p className="text-xs text-expense">{errors.purpose.message}</p>}
          </div>
        </form>
      </Modal>
    </div>
  );
}
