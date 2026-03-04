import { Link } from "react-router-dom";
import { ImageIcon, ArrowLeftRight } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { ValueDisplay } from "@/components/ui/ValueDisplay";
import type { CollectionItem } from "@/types/collection";

interface ItemCardProps {
  item: CollectionItem;
}

export function ItemCard({ item }: ItemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to={`/item/${item.id}`}
        className="group block rounded-card border border-border bg-surface overflow-hidden transition-all duration-300 hover:border-amber/30 hover:shadow-lg hover:shadow-amber/5 hover:scale-[1.02]"
      >
        {/* Photo */}
        <div className="aspect-square bg-surface-elevated flex items-center justify-center overflow-hidden">
          {item.photo_urls.length > 0 ? (
            <img src={item.photo_urls[0]} alt={item.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex flex-col items-center gap-2 text-graphite">
              <ImageIcon className="h-8 w-8" strokeWidth={1} />
              <span className="text-[10px]">No photo</span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-3 space-y-1.5">
          <h3 className="font-heading text-sm font-medium text-ivory truncate group-hover:text-amber transition-colors">
            {item.name}
          </h3>
          <p className="text-xs text-graphite truncate">
            {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
            {item.condition && ` \u00B7 ${item.condition}`}
          </p>
          {item.estimated_value != null && (
            <ValueDisplay
              value={item.estimated_value}
              purchasePrice={item.purchase_price}
              size="sm"
            />
          )}
          {item.for_trade && (
            <Badge variant="amber">
              <ArrowLeftRight className="h-3 w-3" />
              For Trade
            </Badge>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
