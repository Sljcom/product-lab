import { useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowLeft, Package } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAddItem } from "@/hooks/useCollection";
import { CATEGORIES, CONDITIONS } from "@/types/collection";
import clsx from "clsx";

const addItemSchema = z.object({
  category: z.enum(["cards", "vinyl", "toys", "comics", "sneakers"]),
  name: z.string().min(1, "Name is required").max(200),
  description: z.string().max(500).optional(),
  condition: z.enum(["mint", "near-mint", "excellent", "good", "fair", "poor"]).optional(),
  grade: z.string().max(20).optional(),
  purchase_price: z.string().optional(),
  purchase_date: z.string().optional(),
  estimated_value: z.string().optional(),
  notes: z.string().max(1000).optional(),
  for_trade: z.boolean(),
  trade_description: z.string().max(300).optional(),
});

type AddItemForm = z.infer<typeof addItemSchema>;

export function AddItemPage() {
  const navigate = useNavigate();
  const addItem = useAddItem();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AddItemForm>({
    resolver: zodResolver(addItemSchema),
    defaultValues: { for_trade: false },
  });

  const forTrade = watch("for_trade");

  const onSubmit = async (data: AddItemForm) => {
    const purchasePrice = data.purchase_price ? Number(data.purchase_price) : undefined;
    const estimatedValue = data.estimated_value ? Number(data.estimated_value) : undefined;
    await addItem.mutateAsync({
      category: data.category,
      name: data.name,
      description: data.description,
      condition: data.condition,
      grade: data.grade,
      purchase_price: purchasePrice !== undefined && !isNaN(purchasePrice) ? purchasePrice : undefined,
      purchase_date: data.purchase_date,
      estimated_value: estimatedValue !== undefined && !isNaN(estimatedValue) ? estimatedValue : undefined,
      notes: data.notes,
      for_trade: data.for_trade,
      trade_description: data.trade_description,
    });
    navigate("/dashboard");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-ash hover:text-ivory transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="mx-auto max-w-xl">
        <div className="flex items-center gap-3 mb-6">
          <Package className="h-6 w-6 text-amber" strokeWidth={1.5} />
          <h1 className="font-heading text-2xl font-bold text-ivory">Add Item</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-ash mb-2">Category</label>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <div className="grid grid-cols-5 gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      type="button"
                      key={cat.value}
                      onClick={() => field.onChange(cat.value)}
                      className={clsx(
                        "rounded-button border py-2 text-xs font-medium transition-all",
                        field.value === cat.value
                          ? "border-amber bg-amber-dim text-amber"
                          : "border-border text-ash hover:text-ivory hover:border-ash/40",
                      )}
                    >
                      {cat.label.split(" ")[0]}
                    </button>
                  ))}
                </div>
              )}
            />
            {errors.category && <p className="mt-1 text-xs text-rose">{errors.category.message}</p>}
          </div>

          <Input
            label="Item Name"
            placeholder="e.g. 2017 Panini Prizm Patrick Mahomes #269"
            error={errors.name?.message}
            {...register("name")}
          />

          <div>
            <label className="block text-sm font-medium text-ash mb-1.5">Description</label>
            <textarea
              placeholder="Any details about this item..."
              rows={3}
              className="w-full rounded-input border border-border bg-surface px-3.5 py-2.5 text-sm text-ivory placeholder:text-graphite focus:outline-none focus:ring-2 focus:ring-amber/50 focus:border-amber transition-colors resize-none"
              {...register("description")}
            />
          </div>

          {/* Condition */}
          <div>
            <label className="block text-sm font-medium text-ash mb-2">Condition</label>
            <Controller
              name="condition"
              control={control}
              render={({ field }) => (
                <div className="grid grid-cols-3 gap-2">
                  {CONDITIONS.map((cond) => (
                    <button
                      type="button"
                      key={cond.value}
                      onClick={() => field.onChange(field.value === cond.value ? undefined : cond.value)}
                      className={clsx(
                        "rounded-button border py-2 text-xs font-medium transition-all",
                        field.value === cond.value
                          ? "border-amber bg-amber-dim text-amber"
                          : "border-border text-ash hover:text-ivory hover:border-ash/40",
                      )}
                    >
                      {cond.label}
                    </button>
                  ))}
                </div>
              )}
            />
          </div>

          <Input
            label="Grade (optional)"
            placeholder="e.g. PSA 9, BGS 9.5, CGC 9.8"
            {...register("grade")}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Purchase Price"
              type="number"
              placeholder="$0.00"
              step="0.01"
              min="0"
              error={errors.purchase_price?.message}
              {...register("purchase_price")}
            />
            <Input
              label="Estimated Value"
              type="number"
              placeholder="$0.00"
              step="0.01"
              min="0"
              error={errors.estimated_value?.message}
              {...register("estimated_value")}
            />
          </div>

          <Input
            label="Purchase Date"
            type="date"
            {...register("purchase_date")}
          />

          <div>
            <label className="block text-sm font-medium text-ash mb-1.5">Notes</label>
            <textarea
              placeholder="Personal notes, storage location, etc."
              rows={2}
              className="w-full rounded-input border border-border bg-surface px-3.5 py-2.5 text-sm text-ivory placeholder:text-graphite focus:outline-none focus:ring-2 focus:ring-amber/50 focus:border-amber transition-colors resize-none"
              {...register("notes")}
            />
          </div>

          {/* Trade toggle */}
          <div className="rounded-card border border-border bg-surface p-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-border bg-surface-elevated text-amber accent-amber"
                {...register("for_trade")}
              />
              <span className="text-sm font-medium text-ivory">Mark as For Trade</span>
            </label>
            {forTrade && (
              <div className="mt-3">
                <Input
                  label="What are you looking for?"
                  placeholder="e.g. Looking for vintage baseball cards"
                  {...register("trade_description")}
                />
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={() => navigate(-1)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting} className="flex-1">
              Save Item
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
