import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Layers,
  Star,
  BarChart3,
  Lock,
} from "lucide-react";
import { useSprint } from "./useSprints";
import { useUserSprints } from "@/features/dashboard/useUserSprints";
import { useAuthStore } from "@/stores/authStore";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";
import { CATEGORY_META } from "@/types/sprint";
import { FREE_TIER_SPRINT_LIMIT } from "@/types/user";
import { supabase } from "@/lib/supabase";
import { toast } from "@/lib/toast";
import { pluralize } from "@/lib/utils";

export function SprintDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const profile = useAuthStore((s) => s.profile);
  const { data: sprint, isLoading } = useSprint(id ?? "");
  const { data: userSprints } = useUserSprints();

  const activeSprints = userSprints?.filter((us) => us.status === "active") ?? [];
  const existingUserSprint = userSprints?.find((us) => us.sprint_id === id);
  const isFreeAtLimit =
    profile?.subscription_tier === "free" &&
    activeSprints.length >= FREE_TIER_SPRINT_LIMIT;

  async function handleStart() {
    if (!profile || !sprint) return;

    if (isFreeAtLimit && !existingUserSprint) {
      navigate("/pricing");
      return;
    }

    if (existingUserSprint?.status === "active") {
      navigate(`/learn/${sprint.id}`);
      return;
    }

    const { error } = await supabase.from("user_sprints").insert({
      user_id: profile.id,
      sprint_id: sprint.id,
      status: "active",
      cards_total: sprint.cards.length,
    });

    if (error) {
      toast("Failed to start sprint", "error");
      return;
    }

    navigate(`/learn/${sprint.id}`);
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  if (!sprint) {
    return (
      <div className="py-12 text-center text-gray-400">Sprint not found.</div>
    );
  }

  const meta = CATEGORY_META[sprint.category];
  const learnCards = sprint.cards.filter((c) => c.type === "learn");
  const quizCards = sprint.cards.filter((c) => c.type === "quiz");

  return (
    <div className="flex flex-col gap-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="size-4" />
        Back
      </button>

      <Card>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="primary">{meta.label}</Badge>
          <Badge>{sprint.difficulty}</Badge>
        </div>

        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          {sprint.title}
        </h1>
        <p className="mb-4 text-gray-600">{sprint.description}</p>

        <div className="mb-6 flex flex-wrap gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" />
            {sprint.estimated_weeks} {pluralize(sprint.estimated_weeks, "week")}
          </span>
          <span className="flex items-center gap-1.5">
            <Layers className="size-4" />
            {learnCards.length} lessons, {quizCards.length} quizzes
          </span>
          <span className="flex items-center gap-1.5">
            <BarChart3 className="size-4" />
            {sprint.cards.length} total cards
          </span>
          {sprint.rating_count > 0 ? (
            <span className="flex items-center gap-1.5">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              {sprint.rating_avg.toFixed(1)} ({sprint.rating_count} reviews)
            </span>
          ) : null}
        </div>

        {isFreeAtLimit && !existingUserSprint ? (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700">
            <Lock className="size-4 shrink-0" />
            <span>
              You&apos;ve reached the free tier limit ({FREE_TIER_SPRINT_LIMIT}{" "}
              active sprints). Upgrade to Pro for unlimited sprints.
            </span>
          </div>
        ) : null}

        <Button onClick={handleStart} className="w-full">
          {existingUserSprint?.status === "active"
            ? "Continue Sprint"
            : isFreeAtLimit
            ? "Upgrade to Start"
            : "Start Sprint"}
        </Button>
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-bold text-gray-900">Preview</h2>
        <div className="flex flex-col gap-2">
          {sprint.cards.slice(0, 3).map((card, i) => (
            <div
              key={card.id}
              className="flex items-center gap-3 rounded-lg bg-gray-50 p-3"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
                {i + 1}
              </span>
              <span className="text-sm text-gray-700">{card.front}</span>
            </div>
          ))}
          {sprint.cards.length > 3 ? (
            <p className="text-center text-xs text-gray-400">
              +{sprint.cards.length - 3} more cards
            </p>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
