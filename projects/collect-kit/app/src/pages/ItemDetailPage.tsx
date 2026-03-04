import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ImageIcon, ArrowLeftRight, Trash2, Edit, Calendar, Tag } from "lucide-react";
import { useCollectionItem, useDeleteItem } from "@/hooks/useCollection";
import { ValueDisplay } from "@/components/ui/ValueDisplay";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatDate, formatCurrency } from "@/lib/format";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";

export function ItemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: item, isLoading } = useCollectionItem(id ?? "");
  const deleteItem = useDeleteItem();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = async () => {
    if (!id) return;
    await deleteItem.mutateAsync(id);
    navigate("/dashboard");
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <Skeleton className="h-64 w-full rounded-card" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="py-20 text-center">
        <p className="text-ash">Item not found</p>
        <Button variant="secondary" onClick={() => navigate("/dashboard")} className="mt-4">
          Back to Collection
        </Button>
      </div>
    );
  }

  return (
    <motion.div
      className="mx-auto max-w-2xl"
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

      {/* Photo */}
      <div className="aspect-video rounded-card border border-border bg-surface-elevated flex items-center justify-center overflow-hidden mb-6">
        {item.photo_urls.length > 0 ? (
          <img src={item.photo_urls[0]} alt={item.name} className="h-full w-full object-contain" />
        ) : (
          <div className="flex flex-col items-center gap-3 text-graphite">
            <ImageIcon className="h-16 w-16" strokeWidth={1} />
            <span className="text-sm">No photo uploaded</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-heading text-xl font-bold text-ivory">{item.name}</h1>
            <p className="mt-1 text-sm text-graphite">
              {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
              {item.condition && ` \u00B7 ${item.condition.charAt(0).toUpperCase() + item.condition.slice(1)}`}
              {item.grade && ` \u00B7 ${item.grade}`}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            {item.for_trade && (
              <Badge variant="amber">
                <ArrowLeftRight className="h-3 w-3" />
                For Trade
              </Badge>
            )}
          </div>
        </div>

        {/* Value */}
        <div className="rounded-card border border-border bg-surface p-4 grid grid-cols-2 gap-4">
          <div>
            <span className="text-xs text-graphite block mb-1">Estimated Value</span>
            {item.estimated_value != null ? (
              <ValueDisplay value={item.estimated_value} purchasePrice={item.purchase_price} size="lg" />
            ) : (
              <span className="text-sm text-ash">Not set</span>
            )}
          </div>
          <div>
            <span className="text-xs text-graphite block mb-1">Purchase Price</span>
            <span className="font-mono text-sm text-ash">
              {item.purchase_price != null ? formatCurrency(item.purchase_price) : "Not set"}
            </span>
          </div>
        </div>

        {/* Description */}
        {item.description && (
          <div>
            <h3 className="text-sm font-medium text-ash mb-1">Description</h3>
            <p className="text-sm text-ivory leading-relaxed">{item.description}</p>
          </div>
        )}

        {/* Metadata */}
        <div className="flex flex-wrap gap-3">
          {item.purchase_date && (
            <div className="flex items-center gap-1.5 text-xs text-graphite">
              <Calendar className="h-3.5 w-3.5" />
              Acquired {formatDate(item.purchase_date)}
            </div>
          )}
          {item.grade && (
            <div className="flex items-center gap-1.5 text-xs text-graphite">
              <Tag className="h-3.5 w-3.5" />
              Grade: {item.grade}
            </div>
          )}
        </div>

        {/* Notes */}
        {item.notes && (
          <div className="rounded-card border border-border bg-surface p-4">
            <h3 className="text-sm font-medium text-ash mb-1">Notes</h3>
            <p className="text-sm text-ivory/80">{item.notes}</p>
          </div>
        )}

        {/* Trade info */}
        {item.for_trade && item.trade_description && (
          <div className="rounded-card border border-amber/20 bg-amber-dim p-4">
            <h3 className="text-sm font-medium text-amber mb-1">Looking For</h3>
            <p className="text-sm text-ivory/80">{item.trade_description}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-4 border-t border-border">
          <Button variant="secondary" disabled className="flex-1">
            <Edit className="h-4 w-4" />
            Edit
          </Button>
          <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      {/* Delete modal */}
      <Modal open={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Delete Item">
        <p className="text-sm text-ash mb-4">
          Are you sure you want to delete <strong className="text-ivory">{item.name}</strong>? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)} className="flex-1">
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} loading={deleteItem.isPending} className="flex-1">
            Delete
          </Button>
        </div>
      </Modal>
    </motion.div>
  );
}
