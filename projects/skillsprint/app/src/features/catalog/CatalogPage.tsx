import { useState } from "react";
import { Search } from "lucide-react";
import { useSprints } from "./useSprints";
import { CategoryGrid } from "./CategoryGrid";
import { SprintCard } from "./SprintCard";
import { Spinner } from "@/components/ui/Spinner";
import type { SprintCategory } from "@/types/sprint";

export function CatalogPage() {
  const [category, setCategory] = useState<SprintCategory | null>(null);
  const [search, setSearch] = useState("");
  const { data: sprints, isLoading } = useSprints(category ?? undefined);

  const filtered = sprints?.filter(
    (s) =>
      !search ||
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sprint Catalog</h1>
        <p className="text-sm text-gray-500">
          Browse practical life skills you can master in minutes a day
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search sprints..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
        />
      </div>

      <CategoryGrid selected={category} onSelect={setCategory} />

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner />
        </div>
      ) : filtered && filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((sprint) => (
            <SprintCard key={sprint.id} sprint={sprint} />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center text-gray-400">
          <p>No sprints found. Try a different category or search term.</p>
        </div>
      )}
    </div>
  );
}
