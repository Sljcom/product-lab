import { ChallengePreview } from "@/features/challenges/challenge-preview";
import { createClient } from "@/lib/supabase/server";
import type { Challenge } from "@/types/challenge";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: challenge } = await supabase
    .from("challenges")
    .select("title, description, participant_count")
    .eq("slug", slug)
    .single();

  if (!challenge) return { title: "Challenge Not Found" };

  return {
    title: challenge.title,
    description:
      challenge.description ??
      `Join ${challenge.participant_count} people in this fitness challenge!`,
    openGraph: {
      title: `${challenge.title} | SprintFit`,
      description:
        challenge.description ??
        `Join ${challenge.participant_count} people in this fitness challenge!`,
    },
  };
}

export default async function PublicChallengePage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: challenge } = await supabase
    .from("challenges")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!challenge) notFound();

  const { data: topParticipants } = await supabase
    .from("challenge_participants")
    .select("total_value, profile:profiles(display_name)")
    .eq("challenge_id", challenge.id)
    .order("total_value", { ascending: false })
    .limit(3);

  const participants = (topParticipants ?? []).map((p) => {
    const profile = p.profile as unknown as { display_name: string };
    return {
      display_name: profile?.display_name ?? "Unknown",
      total_value: Number(p.total_value),
    };
  });

  return <ChallengePreview challenge={challenge as Challenge} topParticipants={participants} />;
}
