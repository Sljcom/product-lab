import { AppLayout } from "@/components/layout/AppLayout";
import { MatchView } from "@/components/game/MatchView";
import { PageTransition } from "@/components/layout/PageTransition";

export function GamePage() {
  return (
    <AppLayout hideFooter>
      <PageTransition>
        <MatchView />
      </PageTransition>
    </AppLayout>
  );
}
