import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Plus, Trash2, DollarSign } from "lucide-react";
import { useWishlist, useAddWishlistItem, useDeleteWishlistItem } from "@/hooks/useWishlist";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyWishlistIllustration } from "@/components/illustrations/EmptyWishlistIllustration";
import { CATEGORIES } from "@/types/collection";
import { formatCurrency } from "@/lib/format";
import clsx from "clsx";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const wishlistSchema = z.object({
  category: z.enum(["cards", "vinyl", "toys", "comics", "sneakers"]),
  name: z.string().min(1, "Name is required").max(200),
  description: z.string().max(300).optional(),
  max_price: z.string().optional(),
});

type WishlistForm = z.infer<typeof wishlistSchema>;

export function WishlistPage() {
  const { data: items, isLoading } = useWishlist();
  const addItem = useAddWishlistItem();
  const deleteItem = useDeleteWishlistItem();
  const [showAdd, setShowAdd] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<WishlistForm>({ resolver: zodResolver(wishlistSchema) });

  const onSubmit = async (data: WishlistForm) => {
    const maxPriceNum = data.max_price ? Number(data.max_price) : undefined;
    await addItem.mutateAsync({
      category: data.category,
      name: data.name,
      description: data.description,
      max_price: maxPriceNum !== undefined && !isNaN(maxPriceNum) ? maxPriceNum : undefined,
    });
    reset();
    setShowAdd(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Star className="h-6 w-6 text-amber" strokeWidth={1.5} />
          <h1 className="font-heading text-2xl font-bold text-ivory">Wishlist</h1>
        </div>
        <Button size="md" onClick={() => setShowAdd(true)}>
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 rounded-card border border-border bg-surface p-4">
              <Skeleton className="h-10 w-10 rounded-lg" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : !items || items.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <EmptyWishlistIllustration />
          <h2 className="mt-4 font-heading text-lg font-semibold text-ivory">
            What are you looking for?
          </h2>
          <p className="mt-2 text-sm text-ash max-w-sm">
            Add items to your wishlist and we&apos;ll let you know when they appear on the trade feed.
          </p>
          <Button className="mt-6" onClick={() => setShowAdd(true)}>
            <Plus className="h-4 w-4" />
            Add First Item
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: i * 0.04 }}
              className="flex items-center gap-4 rounded-card border border-border bg-surface p-4 transition-colors hover:border-amber/20"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-dim">
                <Star className="h-5 w-5 text-amber" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-ivory truncate">{item.name}</h3>
                <p className="text-xs text-graphite">
                  {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                  {item.description && ` \u00B7 ${item.description}`}
                </p>
              </div>
              {item.max_price != null && (
                <div className="flex items-center gap-1 text-xs text-ash shrink-0">
                  <DollarSign className="h-3 w-3" />
                  Max {formatCurrency(item.max_price)}
                </div>
              )}
              <button
                onClick={() => deleteItem.mutate(item.id)}
                className="shrink-0 rounded-lg p-1.5 text-graphite hover:text-rose hover:bg-rose-dim transition-colors"
                aria-label={`Delete ${item.name}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add wishlist modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add to Wishlist">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                          : "border-border text-ash hover:text-ivory",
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
          <Input label="Item Name" placeholder="What are you looking for?" error={errors.name?.message} {...register("name")} />
          <Input label="Description (optional)" placeholder="Any specifics..." {...register("description")} />
          <Input label="Max Price (optional)" type="number" placeholder="$0.00" step="0.01" min="0" {...register("max_price")} />
          <div className="flex gap-3">
            <Button type="button" variant="secondary" onClick={() => setShowAdd(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting} className="flex-1">
              Add
            </Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}
