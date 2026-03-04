import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CATEGORY_META, type Sprint } from "@/types/sprint";
import type { UserSprint } from "@/types/progress";

interface ActiveSprintCardProps {
  sprint: Sprint;
  userSprint: UserSprint;
}

export function ActiveSprintCard({ sprint, userSprint }: ActiveSprintCardProps) {
  const meta = CATEGORY_META[sprint.category];

  return (
    <Link to={`/learn/${sprint.id}`}>
      <Card className="transition-shadow hover:shadow-md" padding="sm">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="mb-1 flex items-center gap-2">
              <Badge variant="primary" size="sm">
                {meta.label}
              </Badge>
            </div>
            <h3 className="font-semibold text-gray-900">{sprint.title}</h3>
            <div className="mt-2">
              <ProgressBar
                value={userSprint.cards_completed}
                max={userSprint.cards_total}
                color="success"
                size="sm"
              />
              <p className="mt-1 text-xs text-gray-400">
                {userSprint.cards_completed}/{userSprint.cards_total} cards
              </p>
            </div>
          </div>
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
            <Play className="ml-0.5 size-5 fill-current" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
