import { useNavigate } from "react-router-dom";
import Card from "@/components/ui/Card";
import MoodBadge from "@/components/MoodBadge";
import { formatEntryDate, formatDuration } from "@/lib/format";
import type { Entry } from "@/types/entry";

interface EntryCardProps {
  entry: Entry;
}

function EntryCard({ entry }: EntryCardProps) {
  const navigate = useNavigate();

  const preview =
    entry.formatted_entry.length > 120
      ? entry.formatted_entry.slice(0, 120) + "..."
      : entry.formatted_entry;

  return (
    <Card onClick={() => navigate(`/journal/${entry.id}`)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-400">
            {formatEntryDate(entry.created_at)} &middot;{" "}
            {formatDuration(entry.duration_seconds)}
          </p>
          <p className="mt-1.5 text-sm text-gray-700 line-clamp-2">
            {preview}
          </p>
        </div>
        <MoodBadge mood={entry.mood_primary} size="sm" />
      </div>
    </Card>
  );
}

export default EntryCard;
