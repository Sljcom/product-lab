import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { useEntries } from "./useEntries";
import EntryCard from "./EntryCard";
import Spinner from "@/components/ui/Spinner";
import type { MoodType } from "@/types/entry";

const MOOD_FILTER_OPTIONS: { value: MoodType | "all"; label: string }[] = [
  { value: "all", label: "All Moods" },
  { value: "happy", label: "Happy" },
  { value: "sad", label: "Sad" },
  { value: "anxious", label: "Anxious" },
  { value: "calm", label: "Calm" },
  { value: "angry", label: "Angry" },
  { value: "excited", label: "Excited" },
  { value: "grateful", label: "Grateful" },
  { value: "nostalgic", label: "Nostalgic" },
  { value: "stressed", label: "Stressed" },
  { value: "neutral", label: "Neutral" },
];

function JournalPage() {
  const navigate = useNavigate();
  const { data: entries, isLoading } = useEntries();
  const [search, setSearch] = useState("");
  const [moodFilter, setMoodFilter] = useState<MoodType | "all">("all");

  const filtered = useMemo(() => {
    if (!entries) return [];
    return entries.filter((entry) => {
      const matchesSearch =
        !search ||
        entry.formatted_entry.toLowerCase().includes(search.toLowerCase());
      const matchesMood =
        moodFilter === "all" || entry.mood_primary === moodFilter;
      return matchesSearch && matchesMood;
    });
  }, [entries, search, moodFilter]);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Journal</h1>
        <button
          onClick={() => navigate("/record")}
          className="flex size-10 items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          aria-label="New entry"
        >
          <Plus className="size-5" />
        </button>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search entries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </div>
        <select
          value={moodFilter}
          onChange={(e) =>
            setMoodFilter(e.target.value as MoodType | "all")
          }
          className="rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        >
          {MOOD_FILTER_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-gray-400">
            {entries?.length === 0
              ? "No journal entries yet."
              : "No entries match your search."}
          </p>
          {entries?.length === 0 && (
            <button
              onClick={() => navigate("/record")}
              className="mt-3 text-sm font-medium text-indigo-600 hover:text-indigo-500"
            >
              Record your first entry
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}

export default JournalPage;
