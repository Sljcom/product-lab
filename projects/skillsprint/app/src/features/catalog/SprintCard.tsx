import { Link } from "react-router-dom";
import { Clock, Layers, Star } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CATEGORY_META, type Sprint } from "@/types/sprint";
import { pluralize } from "@/lib/utils";

interface SprintCardProps {
  sprint: Sprint;
}

export function SprintCard({ sprint }: SprintCardProps) {
  const meta = CATEGORY_META[sprint.category];

  return (
    <Link to={`/sprints/${sprint.id}`}>
      <Card
        className="transition-shadow hover:shadow-md"
        padding="none"
      >
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <Badge variant="primary">{meta.label}</Badge>
            <Badge>{sprint.difficulty}</Badge>
          </div>
          <h3 className="mb-1 text-lg font-bold text-gray-900">
            {sprint.title}
          </h3>
          <p className="mb-3 line-clamp-2 text-sm text-gray-500">
            {sprint.description}
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" />
              {sprint.estimated_weeks} {pluralize(sprint.estimated_weeks, "week")}
            </span>
            <span className="flex items-center gap-1">
              <Layers className="size-3.5" />
              {sprint.cards.length} cards
            </span>
            {sprint.rating_count > 0 ? (
              <span className="flex items-center gap-1">
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                {sprint.rating_avg.toFixed(1)}
              </span>
            ) : null}
          </div>
        </div>
      </Card>
    </Link>
  );
}
