import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Bookmark, Users, TrendingUp } from "lucide-react";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { CategoryChips } from "@/features/explore/CategoryChips";
import { TRENDING_DROPS } from "@/lib/demo-data";

export function ExploreView() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredDrops = TRENDING_DROPS.filter((drop) => {
    if (search) {
      const q = search.toLowerCase();
      return (
        drop.title.toLowerCase().includes(q) ||
        drop.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="font-heading text-2xl font-bold text-text-primary mb-2">
        Explore Drops
      </h1>
      <p className="text-text-secondary mb-6">
        Discover curated link collections from the community.
      </p>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-tertiary" />
        <input
          type="text"
          placeholder="Search public Drops..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-border bg-surface pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
        />
      </div>

      {/* Categories */}
      <div className="mb-8">
        <CategoryChips selected={category} onSelect={setCategory} />
      </div>

      {/* Trending section */}
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="size-5 text-amber-500" />
        <h2 className="font-heading text-lg font-semibold text-text-primary">
          Trending
        </h2>
      </div>

      {/* Drops grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredDrops.map((drop, i) => (
          <motion.div
            key={drop.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Link to={`/drops/${drop.id}`}>
              <Card hover className="flex flex-col p-4">
                {/* Cover */}
                <div className="mb-3 flex h-20 items-center justify-center rounded-lg bg-gradient-to-br from-primary-50 to-amber-50">
                  <Bookmark className="size-6 text-primary-300" />
                </div>

                {/* Content */}
                <h3 className="font-heading text-base font-semibold text-text-primary line-clamp-1">
                  {drop.title}
                </h3>
                <p className="mt-1 text-sm text-text-secondary line-clamp-2">
                  {drop.description}
                </p>

                {/* Owner + stats */}
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-xs text-text-tertiary">
                    by {drop.owner?.display_name}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-text-tertiary">
                    <span className="flex items-center gap-1">
                      <Bookmark className="size-3" />
                      {drop.link_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="size-3" />
                      {drop.follower_count}
                    </span>
                  </div>
                </div>

                {(drop.follower_count ?? 0) > 200 && (
                  <Badge variant="amber" className="mt-2 self-start">
                    Trending
                  </Badge>
                )}
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {filteredDrops.length === 0 && (
        <p className="py-8 text-center text-text-secondary">
          No Drops found matching your search.
        </p>
      )}
    </motion.div>
  );
}
