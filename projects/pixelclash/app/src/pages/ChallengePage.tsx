import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";
import { Flame, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import type { DailyChallenge } from "@/types/challenge";

export function ChallengePage() {
  const { data: challenge, isLoading } = useQuery<DailyChallenge | null>({
    queryKey: ["daily-challenge", new Date().toISOString().split("T")[0]],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0] ?? "";
      const { data } = await supabase
        .from("daily_challenges")
        .select("*")
        .eq("date", today)
        .eq("active", true)
        .single();
      return data as DailyChallenge | null;
    },
  });

  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-magenta/10 rounded-lg">
              <CalendarDays className="text-magenta" size={22} />
            </div>
            <div>
              <h1 className="font-pixel text-xl text-white">DAILY CHALLENGE</h1>
              <p className="text-ash text-sm font-sans">
                One prompt. 24 hours. Community votes the winner.
              </p>
            </div>
          </div>

          {isLoading ? (
            <Card>
              <div className="space-y-2">
                <SkeletonText />
                <SkeletonText className="w-3/4" />
                <SkeletonText className="w-1/2" />
              </div>
            </Card>
          ) : !challenge ? (
            <Card>
              <p className="text-ash font-sans text-center py-8">
                No challenge today. Check back tomorrow!
              </p>
            </Card>
          ) : (
            <Card glow="magenta">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="magenta">
                    <Flame size={12} />
                    Today&apos;s Challenge
                  </Badge>
                  <span className="text-ash text-xs font-sans">
                    {challenge.submission_count} submissions
                  </span>
                </div>

                <div>
                  <p className="text-fog text-xs font-sans uppercase tracking-widest mb-1">
                    Prompt
                  </p>
                  <p className="font-pixel text-2xl text-white">
                    {challenge.prompt_text.toUpperCase()}
                  </p>
                </div>

                {challenge.constraint_text && (
                  <div className="p-3 bg-amber/10 border border-amber/30 rounded-lg">
                    <p className="text-amber text-sm font-sans">
                      Constraint: {challenge.constraint_text}
                    </p>
                  </div>
                )}

                <div className="flex items-center gap-2 p-3 bg-pixel-green/5 border border-pixel-green/20 rounded-lg">
                  <Flame className="text-pixel-green" size={16} />
                  <p className="text-pixel-green text-sm font-sans">
                    Complete to earn +25 XP &bull; Streak bonus at 7 and 30 days
                  </p>
                </div>

                <Link to="/challenge/draw">
                  <Button variant="primary" size="lg" className="w-full">
                    Start Drawing
                  </Button>
                </Link>
              </div>
            </Card>
          )}

          {/* Submissions preview */}
          <div>
            <h2 className="font-pixel text-sm text-ash mb-4">TODAY&apos;S SUBMISSIONS</h2>
            <div className="flex flex-wrap gap-2">
              {isLoading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} width="80px" height="80px" rounded="md" />
                  ))
                : (
                    <p className="text-fog text-sm font-sans">
                      Play first to see submissions!
                    </p>
                  )}
            </div>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
