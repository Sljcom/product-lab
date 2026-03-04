import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight, ImageIcon, MessageCircle, Search } from "lucide-react";
import { useTradesFeed } from "@/hooks/useTradesFeed";
import { CategoryPills } from "@/components/ui/CategoryPills";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ItemCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyTradesIllustration } from "@/components/illustrations/EmptyTradesIllustration";
import { formatCurrency } from "@/lib/format";
import type { Category } from "@/types/collection";
import type { TradeListing } from "@/types/trade";

export function ExplorePage() {
  const [category, setCategory] = useState<Category | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { data: trades, isLoading } = useTradesFeed(category === "all" ? undefined : category);
  const [selectedTrade, setSelectedTrade] = useState<TradeListing | null>(null);

  const filteredTrades = trades?.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return t.name.toLowerCase().includes(q) || t.trade_description?.toLowerCase().includes(q);
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <ArrowLeftRight className="h-6 w-6 text-amber" strokeWidth={1.5} />
        <h1 className="font-heading text-2xl font-bold text-ivory">Explore Trades</h1>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-graphite" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search trades..."
            className="w-full rounded-input border border-border bg-surface pl-10 pr-4 py-2 text-sm text-ivory placeholder:text-graphite focus:outline-none focus:ring-2 focus:ring-amber/50 focus:border-amber transition-colors"
          />
        </div>
      </div>

      <CategoryPills selected={category} onChange={setCategory} />

      {/* Trade feed */}
      <div className="mt-6">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <ItemCardSkeleton key={i} />
            ))}
          </div>
        ) : !filteredTrades || filteredTrades.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <EmptyTradesIllustration />
            <h2 className="mt-4 font-heading text-lg font-semibold text-ivory">No trades found</h2>
            <p className="mt-2 text-sm text-ash max-w-sm">
              Be the first! Mark items in your collection as "For Trade" to appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTrades.map((trade, i) => (
              <motion.div
                key={trade.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="rounded-card border border-border bg-surface overflow-hidden transition-all duration-300 hover:border-amber/30 hover:shadow-lg hover:shadow-amber/5"
              >
                {/* Photo */}
                <div className="aspect-[4/3] bg-surface-elevated flex items-center justify-center">
                  {trade.photo_urls.length > 0 ? (
                    <img src={trade.photo_urls[0]} alt={trade.name} className="h-full w-full object-cover" />
                  ) : (
                    <ImageIcon className="h-10 w-10 text-graphite" strokeWidth={1} />
                  )}
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-heading text-sm font-medium text-ivory">{trade.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-graphite">
                    <span>@{trade.user.username}</span>
                    <span>{trade.category}</span>
                    {trade.condition && <span>{trade.condition}</span>}
                  </div>
                  {trade.estimated_value != null && (
                    <span className="font-mono text-sm font-semibold text-amber">
                      {formatCurrency(trade.estimated_value)}
                    </span>
                  )}
                  {trade.trade_description && (
                    <p className="text-xs text-ash line-clamp-2">{trade.trade_description}</p>
                  )}
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setSelectedTrade(trade)}
                    className="w-full mt-2"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    I&apos;m Interested
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Interest modal */}
      <Modal open={!!selectedTrade} onClose={() => setSelectedTrade(null)} title="Express Interest">
        {selectedTrade && (
          <div className="space-y-4">
            <p className="text-sm text-ash">
              Let <strong className="text-ivory">@{selectedTrade.user.username}</strong> know you&apos;re
              interested in their <strong className="text-ivory">{selectedTrade.name}</strong>.
            </p>
            <textarea
              placeholder="What would you like to trade for it?"
              rows={3}
              className="w-full rounded-input border border-border bg-surface-elevated px-3.5 py-2.5 text-sm text-ivory placeholder:text-graphite focus:outline-none focus:ring-2 focus:ring-amber/50 focus:border-amber transition-colors resize-none"
            />
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setSelectedTrade(null)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={() => setSelectedTrade(null)} className="flex-1">
                Send Interest
              </Button>
            </div>
            <p className="text-xs text-graphite text-center">
              In the MVP, this sends a notification. Full messaging coming in V2.
            </p>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}
