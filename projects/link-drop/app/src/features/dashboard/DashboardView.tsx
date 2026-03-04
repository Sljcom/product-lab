import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useDrops } from "@/hooks/useDrops";
import { useUiStore } from "@/store/uiStore";
import { Button } from "@/components/Button";
import { Skeleton } from "@/components/Skeleton";
import { EmptyDrops } from "@/components/illustrations/EmptyDrops";
import { DropCard } from "@/features/dashboard/DropCard";
import { QuickSave } from "@/features/dashboard/QuickSave";

export function DashboardView() {
  const { user } = useAuth();
  const { data: drops, isLoading } = useDrops(user?.id);
  const { openCreateDropModal } = useUiStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Quick save bar */}
      <div className="mb-6">
        <QuickSave />
      </div>

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold text-text-primary">
          My Drops
        </h1>
        <Button size="sm" onClick={openCreateDropModal}>
          <Plus className="size-4" />
          New Drop
        </Button>
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-lg border border-border p-4">
              <Skeleton className="mb-3 h-24 w-full rounded-lg" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="mt-2 h-4 w-1/2" />
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && (!drops || drops.length === 0) && (
        <div className="flex flex-col items-center py-16 text-center">
          <EmptyDrops className="mb-6 w-48" />
          <h3 className="font-heading text-lg font-semibold text-text-primary">
            Create your first Drop
          </h3>
          <p className="mt-1 max-w-sm text-sm text-text-secondary">
            A Drop is a curated collection of links. Create one to start saving
            and organizing the best of the web.
          </p>
          <Button className="mt-4" onClick={openCreateDropModal}>
            <Plus className="size-4" />
            Create a Drop
          </Button>
        </div>
      )}

      {/* Drops grid */}
      {!isLoading && drops && drops.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {drops.map((drop, i) => (
            <motion.div
              key={drop.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <DropCard drop={drop} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
