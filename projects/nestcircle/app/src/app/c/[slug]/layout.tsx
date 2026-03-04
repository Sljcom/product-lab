import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ReactNode } from "react";
import CircleHeader from "./CircleHeader";
import CircleTabs from "./CircleTabs";

interface CircleLayoutProps {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: circle } = await supabase
    .from("circles")
    .select("name, description")
    .eq("slug", slug)
    .single();

  if (!circle) return { title: "Circle Not Found" };

  return {
    title: circle.name,
    description: circle.description || `${circle.name} community on NestCircle`,
  };
}

export default async function CircleLayout({ children, params }: CircleLayoutProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: circle } = await supabase
    .from("circles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!circle) notFound();

  const { data: { user } } = await supabase.auth.getUser();

  let membership = null;
  let memberCount = 0;

  if (user) {
    const { data: member } = await supabase
      .from("members")
      .select("*")
      .eq("circle_id", circle.id)
      .eq("user_id", user.id)
      .single();
    membership = member;
  }

  const { count } = await supabase
    .from("members")
    .select("*", { count: "exact", head: true })
    .eq("circle_id", circle.id);

  memberCount = count ?? 0;

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <CircleHeader
        circle={circle}
        memberCount={memberCount}
        membership={membership}
        userId={user?.id ?? null}
      />
      <CircleTabs slug={slug} />
      <div className="mx-auto max-w-5xl px-4 py-6">{children}</div>
    </div>
  );
}
