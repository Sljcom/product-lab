import { ItemCard } from "./ItemCard";
import { ItemCardSkeleton } from "@/components/ui/Skeleton";
import type { CollectionItem } from "@/types/collection";

interface ItemGridProps {
  items: CollectionItem[];
  isLoading?: boolean;
}

export function ItemGrid({ items, isLoading }: ItemGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <ItemCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
