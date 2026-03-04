"use client";

import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { ChallengeHeader } from "@/features/challenges/challenge-header";
import { useChallenge } from "@/features/challenges/use-challenge";
import { joinChallenge, leaveChallenge } from "@/features/challenges/challenge-actions";
import { ActivityFeed } from "@/features/activity/activity-feed";
import { LogActivityModal } from "@/features/activity/log-activity-modal";
import { Leaderboard } from "@/features/leaderboard/leaderboard";
import { useToast } from "@/components/ui/toast";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function ChallengeDetailPage() {
  const params = useParams();
  const challengeId = params.id as string;
  const { data, isLoading } = useChallenge(challengeId);
  const [isJoining, setIsJoining] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-40 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
        <div className="h-60 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Challenge not found
        </h2>
        <p className="mt-2 text-gray-500">This challenge may have been deleted.</p>
      </div>
    );
  }

  const { challenge, isParticipant, isCreator } = data;

  async function handleJoin() {
    setIsJoining(true);
    const result = await joinChallenge(challengeId);
    setIsJoining(false);
    if (result.error) {
      showToast(result.error, "error");
    } else {
      showToast("Joined challenge!");
      await queryClient.invalidateQueries({ queryKey: ["challenge", challengeId] });
    }
  }

  async function handleLeave() {
    const result = await leaveChallenge(challengeId);
    if (result.error) {
      showToast(result.error, "error");
    } else {
      showToast("Left challenge");
      await queryClient.invalidateQueries({ queryKey: ["challenge", challengeId] });
    }
  }

  return (
    <div className="space-y-6">
      <ChallengeHeader
        challenge={challenge}
        isParticipant={isParticipant}
        isCreator={isCreator}
        onJoin={handleJoin}
        onLeave={handleLeave}
        isJoining={isJoining}
      />

      {isParticipant && challenge.status === "active" && (
        <Button size="lg" className="w-full" onClick={() => setShowLogModal(true)}>
          Log Today&apos;s Activity
        </Button>
      )}

      <Tabs
        tabs={[
          {
            id: "leaderboard",
            label: "Leaderboard",
            content: <Leaderboard challengeId={challengeId} unit={challenge.unit} />,
          },
          {
            id: "feed",
            label: "Activity Feed",
            content: <ActivityFeed challengeId={challengeId} unit={challenge.unit} />,
          },
        ]}
      />

      <LogActivityModal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        challengeId={challengeId}
        challengeTitle={challenge.title}
        unit={challenge.unit}
      />
    </div>
  );
}
