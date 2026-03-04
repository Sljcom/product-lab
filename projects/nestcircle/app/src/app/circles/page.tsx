import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { CIRCLE_CATEGORIES } from "@/lib/constants";
import { Plus, Users } from "lucide-react";

export const metadata = { title: "My Circles" };

export default async function CirclesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login?redirect=/circles");

  const { data: memberships } = await supabase
    .from("members")
    .select("role, circle_id, circles(id, name, slug, description, category, owner_id)")
    .eq("user_id", user.id)
    .order("joined_at", { ascending: false });

  type CircleData = { id: string; name: string; slug: string; description: string | null; category: string; owner_id: string };
  const circles = (memberships ?? []).map((m) => {
    const circleArr = m.circles as unknown as CircleData[] | null;
    const circle = circleArr?.[0] ?? { id: "", name: "Unknown", slug: "", description: null, category: "general", owner_id: "" };
    return { ...circle, role: m.role };
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">My Circles</h1>
        <Link
          href="/onboard"
          className="inline-flex items-center rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Circle
        </Link>
      </div>

      {circles.length === 0 ? (
        <Card className="text-center">
          <div className="py-12">
            <Users className="mx-auto mb-4 h-12 w-12 text-gray-300" />
            <h2 className="mb-2 text-lg font-semibold text-gray-900">No circles yet</h2>
            <p className="mb-6 text-sm text-gray-500">
              Create a circle or ask someone to invite you
            </p>
            <Link
              href="/onboard"
              className="inline-flex items-center rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
            >
              Create Your First Circle
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {circles.map((circle) => {
            const cat = CIRCLE_CATEGORIES.find((c) => c.value === circle.category);
            return (
              <Link key={circle.id} href={`/c/${circle.slug}`}>
                <Card className="transition-shadow hover:shadow-md">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{cat?.emoji ?? "\u{1F4AC}"}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-semibold text-gray-900">{circle.name}</h3>
                        {circle.role === "owner" && <Badge variant="warning">Owner</Badge>}
                        {circle.role === "admin" && <Badge variant="success">Admin</Badge>}
                      </div>
                      {circle.description && (
                        <p className="mt-1 line-clamp-2 text-sm text-gray-500">{circle.description}</p>
                      )}
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
