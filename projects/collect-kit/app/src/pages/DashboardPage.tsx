import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, LayoutGrid, List } from "lucide-react";
import { useCollection } from "@/hooks/useCollection";
import { useCollectionStore } from "@/stores/useCollectionStore";
import { CategoryPills } from "@/components/ui/CategoryPills";
import { Button } from "@/components/ui/Button";
import { CollectionStats } from "@/components/collection/CollectionStats";
import { ItemGrid } from "@/components/collection/ItemGrid";
import { ItemList } from "@/components/collection/ItemList";
import { EmptyCollectionIllustration } from "@/components/illustrations/EmptyCollectionIllustration";

export function DashboardPage() {
  const { data: items, isLoading } = useCollection();
  const { viewMode, setViewMode, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery } =
    useCollectionStore();

  const filteredItems = useMemo(() => {
    if (!items) return [];
    let result = items;
    if (selectedCategory !== "all") {
      result = result.filter((i) => i.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description?.toLowerCase().includes(q) ||
          i.notes?.toLowerCase().includes(q),
      );
    }
    return result;
  }, [items, selectedCategory, searchQuery]);

  const isEmpty = !isLoading && (!items || items.length === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="font-heading text-2xl font-bold text-ivory">My Collection</h1>
        <Link to="/dashboard/add">
          <Button size="md">
            <Plus className="h-4 w-4" />
            Add Item
          </Button>
        </Link>
      </div>

      {isEmpty ? (
        /* Empty state */
        <div className="flex flex-col items-center py-16 text-center">
          <EmptyCollectionIllustration />
          <h2 className="mt-6 font-heading text-xl font-semibold text-ivory">
            Your collection is empty
          </h2>
          <p className="mt-2 text-sm text-ash max-w-sm">
            Add your first item to start tracking your collection. Cards, vinyl, toys,
            comics, sneakers — we support it all.
          </p>
          <Link to="/dashboard/add" className="mt-6">
            <Button size="lg">
              <Plus className="h-5 w-5" />
              Add Your First Item
            </Button>
          </Link>
        </div>
      ) : (
        <>
          {/* Stats */}
          {items && <CollectionStats items={items} />}

          {/* Toolbar */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CategoryPills selected={selectedCategory} onChange={setSelectedCategory} />
            <div className="flex items-center gap-2">
              {/* Search */}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="rounded-input border border-border bg-surface px-3 py-1.5 text-sm text-ivory placeholder:text-graphite focus:outline-none focus:ring-2 focus:ring-amber/50 focus:border-amber transition-colors w-40"
              />
              {/* View toggle */}
              <div className="flex rounded-button border border-border overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 transition-colors ${viewMode === "grid" ? "bg-amber text-bg" : "text-graphite hover:text-ivory"}`}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 transition-colors ${viewMode === "list" ? "bg-amber text-bg" : "text-graphite hover:text-ivory"}`}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="mt-6">
            {viewMode === "grid" ? (
              <ItemGrid items={filteredItems} isLoading={isLoading} />
            ) : (
              <ItemList items={filteredItems} isLoading={isLoading} />
            )}
            {filteredItems.length === 0 && !isLoading && (
              <p className="py-12 text-center text-sm text-graphite">
                No items match your filters.
              </p>
            )}
          </div>
        </>
      )}
    </motion.div>
  );
}
