import { Link } from "react-router-dom";
import { ImageIcon, ArrowLeftRight, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { ValueDisplay } from "@/components/ui/ValueDisplay";
import { Skeleton } from "@/components/ui/Skeleton";
import type { CollectionItem } from "@/types/collection";

interface ItemListProps {
  items: CollectionItem[];
  isLoading?: boolean;
}

export function ItemList({ items, isLoading }: ItemListProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 rounded-card border border-border bg-surface p-3">
            <Skeleton className="h-12 w-12 rounded-lg shrink-0" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
            </div>
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: i * 0.03 }}
        >
          <Link
            to={`/item/${item.id}`}
            className="group flex items-center gap-4 rounded-card border border-border bg-surface p-3 transition-all duration-200 hover:border-amber/30 hover:bg-surface-elevated"
          >
            {/* Thumbnail */}
            <div className="h-12 w-12 shrink-0 rounded-lg bg-surface-elevated flex items-center justify-center overflow-hidden">
              {item.photo_urls.length > 0 ? (
                <img src={item.photo_urls[0]} alt="" className="h-full w-full object-cover" />
              ) : (
                <ImageIcon className="h-5 w-5 text-graphite" strokeWidth={1} />
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-ivory truncate group-hover:text-amber transition-colors">
                {item.name}
              </h3>
              <p className="text-xs text-graphite truncate">
                {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                {item.condition && ` \u00B7 ${item.condition}`}
                {item.grade && ` \u00B7 ${item.grade}`}
              </p>
            </div>

            {/* Value + badges */}
            <div className="flex items-center gap-3 shrink-0">
              {item.for_trade && (
                <Badge variant="amber">
                  <ArrowLeftRight className="h-3 w-3" />
                </Badge>
              )}
              {item.estimated_value != null && (
                <ValueDisplay value={item.estimated_value} purchasePrice={item.purchase_price} size="sm" />
              )}
              <ChevronRight className="h-4 w-4 text-graphite group-hover:text-ash transition-colors" />
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
