import { Link } from "react-router-dom";
import { FileText, Play, Pencil, Trash2 } from "lucide-react";
import type { Deck } from "@/types/database";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { timeAgo } from "@/lib/utils";

interface DeckCardProps {
  deck: Deck;
  onDelete: (id: string) => void;
}

function DeckCard({ deck, onDelete }: DeckCardProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-sm">
      <div className="flex items-start gap-3 min-w-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
          <FileText size={20} />
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-medium text-gray-900">{deck.title}</h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
            <span>{deck.question_count} questions</span>
            <span>&middot;</span>
            <span>{timeAgo(deck.updated_at)}</span>
            {deck.category && (
              <>
                <span>&middot;</span>
                <Badge label={deck.category} />
              </>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0 ml-2">
        <Link to={`/game/setup/${deck.id}`}>
          <Button size="sm" variant="primary">
            <Play size={14} />
            Play
          </Button>
        </Link>
        <Link to={`/edit/${deck.id}`}>
          <Button size="sm" variant="ghost" aria-label="Edit deck">
            <Pencil size={14} />
          </Button>
        </Link>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onDelete(deck.id)}
          aria-label="Delete deck"
        >
          <Trash2 size={14} className="text-red-500" />
        </Button>
      </div>
    </div>
  );
}

export default DeckCard;
