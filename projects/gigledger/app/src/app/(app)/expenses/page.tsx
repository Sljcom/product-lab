"use client";
import { useState, useEffect, useCallback } from "react";
import { Plus, Receipt, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { SkeletonList } from "@/components/ui/Skeleton";
import { useToast } from "@/stores/toastStore";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/tax-calc";
import type { ExpenseEntry } from "@/types/expenses";
import { EXPENSE_CATEGORY_LABELS } from "@/types/expenses";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { expenseEntrySchema } from "@/lib/schemas";
import { z } from "zod";

type FormData = z.infer<typeof expenseEntrySchema>;

const CATEGORY_OPTIONS = Object.entries(EXPENSE_CATEGORY_LABELS).map(([value, label]) => ({ value, label }));

export default function ExpensesPage() {
  const supabase = createClient();
  const toast = useToast();
  const [entries, setEntries] = useState<ExpenseEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(expenseEntrySchema),
    defaultValues: { date: new Date().toISOString().slice(0, 10), category: "vehicle" },
  });

  const fetchData = useCallback(async () => {
    const year = new Date().getFullYear();
    const { data } = await supabase.from("expense_entries").select("*").gte("date", `${year}-01-01`).order("date", { ascending: false });
    setEntries(data ?? []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => { void fetchData(); }, [fetchData]);

  const onSubmit = async (data: FormData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { error } = await supabase.from("expense_entries").insert({ ...data, user_id: user.id });
    if (error) { toast.error("Failed to add expense."); return; }
    toast.success("Expense logged!");
    reset({ date: new Date().toISOString().slice(0, 10), category: "vehicle" });
    setAddOpen(false);
    void fetchData();
  };

  const deleteEntry = async (id: string) => {
    const { error } = await supabase.from("expense_entries").delete().eq("id", id);
    if (error) { toast.error("Failed to delete."); return; }
    toast.success("Deleted.");
    void fetchData();
  };

  const totalYTD = entries.reduce((sum, e) => sum + Number(e.amount), 0);

  // Category breakdown
  const byCategory = CATEGORY_OPTIONS.map(({ value, label }) => ({
    value,
    label,
    total: entries.filter(e => e.category === value).reduce((sum, e) => sum + Number(e.amount), 0),
  })).filter(c => c.total > 0).sort((a, b) => b.total - a.total);

  if (loading) return <div className="page-container"><SkeletonList count={4} /></div>;

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-sm text-gray-400 mt-0.5">YTD: <span className="num-expense font-semibold">{formatCurrency(totalYTD)}</span></p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setAddOpen(true)}>
          <Plus size={16} /> Log expense
        </Button>
      </div>

      {/* Category breakdown */}
      {byCategory.length > 0 && (
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">By category</h2>
          <div className="space-y-2">
            {byCategory.map(cat => (
              <div key={cat.value} className="flex items-center justify-between">
                <span className="text-sm text-gray-700">{cat.label}</span>
                <span className="num-expense text-sm font-semibold">{formatCurrency(cat.total)}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Entries list */}
      {entries.length === 0 ? (
        <Card className="text-center py-10">
          <Receipt size={32} className="text-gray-200 mx-auto mb-3" />
          <h2 className="text-base font-semibold text-gray-900 mb-2">No expenses yet</h2>
          <p className="text-sm text-gray-500 mb-4">Log business expenses to reduce your taxable income.</p>
          <Button variant="primary" onClick={() => setAddOpen(true)}><Plus size={16} /> Add first expense</Button>
        </Card>
      ) : (
        <div className="space-y-2" role="list">
          {entries.map((entry) => (
            <div key={entry.id} role="listitem" className="bg-white rounded-xl shadow-card px-4 py-3 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <Badge variant="expense" size="sm">{EXPENSE_CATEGORY_LABELS[entry.category as keyof typeof EXPENSE_CATEGORY_LABELS]}</Badge>
                </div>
                <p className="text-xs text-gray-400">{entry.date}{entry.note ? ` · ${entry.note}` : ""}</p>
              </div>
              <div className="flex items-center gap-3">
                <p className="num-expense text-sm font-bold">{formatCurrency(Number(entry.amount))}</p>
                <button onClick={() => deleteEntry(entry.id)} className="text-gray-300 hover:text-expense transition-colors" aria-label="Delete expense">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Expense Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Log expense"
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleSubmit(onSubmit)} loading={isSubmitting}>Save</Button>
          </div>
        }
      >
        <form className="space-y-4" onSubmit={e => e.preventDefault()}>
          <Select label="Category" options={CATEGORY_OPTIONS} error={errors.category?.message} {...register("category")} />
          <Input label="Amount" type="number" min="0.01" step="0.01" placeholder="0.00" error={errors.amount?.message} {...register("amount", { valueAsNumber: true })} />
          <Input label="Date" type="date" error={errors.date?.message} {...register("date")} />
          <Input label="Note (optional)" placeholder="E.g., Phone bill, fuel" error={errors.note?.message} {...register("note")} />
        </form>
      </Modal>
    </div>
  );
}
