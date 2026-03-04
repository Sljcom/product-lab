"use client";
import { useState, useEffect, useCallback } from "react";
import { Plus, TrendingUp, ChevronDown, ChevronUp, Pencil, Trash2 } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Skeleton, SkeletonList } from "@/components/ui/Skeleton";
import { useToast } from "@/stores/toastStore";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/tax-calc";
import type { IncomeSource, IncomeEntry } from "@/types/income";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { incomeEntrySchema, incomeSourceSchema } from "@/lib/schemas";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";

type EntryForm = z.infer<typeof incomeEntrySchema>;
type SourceForm = z.infer<typeof incomeSourceSchema>;

const SOURCE_TYPE_OPTIONS = [
  { value: "rideshare", label: "Rideshare (Uber, Lyft)" },
  { value: "delivery", label: "Delivery (DoorDash, Grubhub)" },
  { value: "freelance", label: "Freelance / Consulting" },
  { value: "marketplace", label: "Marketplace (Etsy, eBay)" },
  { value: "other", label: "Other" },
];

export default function IncomePage() {
  const supabase = createClient();
  const toast = useToast();

  const [sources, setSources] = useState<IncomeSource[]>([]);
  const [entries, setEntries] = useState<IncomeEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedSource, setExpandedSource] = useState<string | null>(null);

  const [addEntryOpen, setAddEntryOpen] = useState(false);
  const [addSourceOpen, setAddSourceOpen] = useState(false);
  const [selectedSourceId, setSelectedSourceId] = useState<string>("");

  const fetchData = useCallback(async () => {
    const year = new Date().getFullYear();
    const [{ data: s }, { data: e }] = await Promise.all([
      supabase.from("income_sources").select("*").is("archived_at", null).order("created_at"),
      supabase.from("income_entries").select("*").gte("date", `${year}-01-01`).order("date", { ascending: false }),
    ]);
    setSources(s ?? []);
    setEntries(e ?? []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => { void fetchData(); }, [fetchData]);

  const entryForm = useForm<EntryForm>({
    resolver: zodResolver(incomeEntrySchema),
    defaultValues: { date: new Date().toISOString().slice(0, 10), source_id: "" },
  });

  const sourceForm = useForm<SourceForm>({
    resolver: zodResolver(incomeSourceSchema),
    defaultValues: { source_type: "other" },
  });

  const openAddEntry = (sourceId?: string) => {
    if (sourceId) {
      entryForm.setValue("source_id", sourceId);
      setSelectedSourceId(sourceId);
    }
    setAddEntryOpen(true);
  };

  const onAddEntry = async (data: EntryForm) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { error } = await supabase.from("income_entries").insert({ ...data, user_id: user.id });
    if (error) { toast.error("Failed to add income entry."); return; }
    toast.success("Income logged!");
    entryForm.reset({ date: new Date().toISOString().slice(0, 10), source_id: "", amount: 0 });
    setAddEntryOpen(false);
    void fetchData();
  };

  const onAddSource = async (data: SourceForm) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { error } = await supabase.from("income_sources").insert({ ...data, user_id: user.id });
    if (error) { toast.error("Failed to add source."); return; }
    toast.success("Income source added!");
    sourceForm.reset();
    setAddSourceOpen(false);
    void fetchData();
  };

  const deleteEntry = async (id: string) => {
    const { error } = await supabase.from("income_entries").delete().eq("id", id);
    if (error) { toast.error("Failed to delete."); return; }
    toast.success("Entry deleted.");
    void fetchData();
  };

  const totalYTD = entries.reduce((sum, e) => sum + Number(e.amount), 0);

  if (loading) return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-9 w-28" />
      </div>
      <Skeleton className="h-16 w-full mb-5 rounded-xl" />
      <SkeletonList count={3} />
    </div>
  );

  const sourceOptions = sources.map(s => ({ value: s.id, label: s.name }));

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Income</h1>
          <p className="text-sm text-gray-400 mt-0.5">YTD: <span className="num-income font-semibold">{formatCurrency(totalYTD)}</span></p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setAddSourceOpen(true)}>
            <Plus size={16} />
            Add source
          </Button>
          <Button variant="primary" size="sm" onClick={() => openAddEntry()}>
            <Plus size={16} />
            Log income
          </Button>
        </div>
      </div>

      {/* Sources */}
      {sources.length === 0 ? (
        <Card className="text-center py-10">
          <TrendingUp size={32} className="text-gray-200 mx-auto mb-3" />
          <h2 className="text-base font-semibold text-gray-900 mb-2">No income sources yet</h2>
          <p className="text-sm text-gray-500 mb-4">Add a source like &quot;DoorDash&quot; or &quot;Etsy&quot; to start tracking.</p>
          <Button variant="primary" onClick={() => setAddSourceOpen(true)}>
            <Plus size={16} /> Add income source
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {sources.map((source) => {
            const sourceEntries = entries.filter(e => e.source_id === source.id);
            const sourceTotal = sourceEntries.reduce((sum, e) => sum + Number(e.amount), 0);
            const expanded = expandedSource === source.id;

            return (
              <Card key={source.id} padding="none">
                {/* Source header */}
                <div
                  className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-50 rounded-xl transition-colors"
                  onClick={() => setExpandedSource(expanded ? null : source.id)}
                  role="button"
                  aria-expanded={expanded}
                  tabIndex={0}
                  onKeyDown={e => { if (e.key === "Enter") setExpandedSource(expanded ? null : source.id); }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sage-50 flex items-center justify-center">
                      <TrendingUp size={18} className="text-sage" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{source.name}</p>
                      <Badge variant="default" size="sm">{source.source_type}</Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="num-income text-sm font-bold">{formatCurrency(sourceTotal)}</p>
                      <p className="text-xs text-gray-400">{sourceEntries.length} entries</p>
                    </div>
                    {expanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                  </div>
                </div>

                {/* Expanded entries */}
                <AnimatePresence>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-gray-200 px-4 pb-3 pt-2 space-y-2">
                        {sourceEntries.length === 0 ? (
                          <p className="text-sm text-gray-400 text-center py-4">No entries yet.</p>
                        ) : (
                          sourceEntries.map((entry) => (
                            <div key={entry.id} className="flex items-center justify-between py-1.5">
                              <div>
                                <p className="text-sm text-gray-700">{entry.date}</p>
                                {entry.note && <p className="text-xs text-gray-400">{entry.note}</p>}
                              </div>
                              <div className="flex items-center gap-3">
                                <p className="num-income text-sm font-semibold">{formatCurrency(Number(entry.amount))}</p>
                                <button
                                  onClick={() => deleteEntry(entry.id)}
                                  className="text-gray-300 hover:text-expense transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-expense rounded"
                                  aria-label="Delete entry"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                        <Button variant="secondary" size="sm" className="w-full mt-2" onClick={() => openAddEntry(source.id)}>
                          <Plus size={14} /> Log {source.name} income
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add Entry Modal */}
      <Modal
        open={addEntryOpen}
        onClose={() => setAddEntryOpen(false)}
        title="Log income"
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setAddEntryOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={entryForm.handleSubmit(onAddEntry)} loading={entryForm.formState.isSubmitting}>Save</Button>
          </div>
        }
      >
        <form className="space-y-4" onSubmit={e => e.preventDefault()}>
          <Select
            label="Income source"
            options={sourceOptions}
            placeholder="Select source..."
            error={entryForm.formState.errors.source_id?.message}
            {...entryForm.register("source_id")}
          />
          <Input
            label="Amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            error={entryForm.formState.errors.amount?.message}
            {...entryForm.register("amount", { valueAsNumber: true })}
          />
          <Input
            label="Date"
            type="date"
            error={entryForm.formState.errors.date?.message}
            {...entryForm.register("date")}
          />
          <Input
            label="Note (optional)"
            placeholder="E.g., 'Weekend earnings'"
            error={entryForm.formState.errors.note?.message}
            {...entryForm.register("note")}
          />
        </form>
      </Modal>

      {/* Add Source Modal */}
      <Modal
        open={addSourceOpen}
        onClose={() => setAddSourceOpen(false)}
        title="Add income source"
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setAddSourceOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={sourceForm.handleSubmit(onAddSource)} loading={sourceForm.formState.isSubmitting}>Add source</Button>
          </div>
        }
      >
        <form className="space-y-4" onSubmit={e => e.preventDefault()}>
          <Input
            label="Source name"
            placeholder="E.g., DoorDash, Etsy, Freelance Clients"
            error={sourceForm.formState.errors.name?.message}
            {...sourceForm.register("name")}
          />
          <Select
            label="Type"
            options={SOURCE_TYPE_OPTIONS}
            error={sourceForm.formState.errors.source_type?.message}
            {...sourceForm.register("source_type")}
          />
        </form>
      </Modal>
    </div>
  );
}
