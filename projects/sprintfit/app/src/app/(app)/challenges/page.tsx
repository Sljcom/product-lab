"use client";

import { Input } from "@/components/ui/input";
import { ChallengeList } from "@/features/challenges/challenge-list";
import { usePublicChallenges } from "@/features/challenges/use-challenges";
import { Search } from "lucide-react";
import { useState } from "react";

export default function DiscoverPage() {
  const [search, setSearch] = useState("");
  const { data: challenges, isLoading } = usePublicChallenges(search || undefined);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Discover Challenges
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Browse trending public challenges and join the competition
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search challenges..."
          className="pl-10"
        />
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
          ))}
        </div>
      ) : (
        <ChallengeList
          challenges={challenges ?? []}
          emptyMessage={search ? "No challenges found" : "No public challenges available yet"}
          showJoinCta
        />
      )}
    </div>
  );
}
