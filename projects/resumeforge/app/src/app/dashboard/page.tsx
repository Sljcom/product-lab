import type { Metadata } from "next";
import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const supabase = await createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const [profileRes, resumesRes, tailoringsRes] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("resumes").select("*").eq("user_id", user.id).order("updated_at", { ascending: false }),
    supabase.from("tailorings").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
  ]);

  const profile = profileRes.data;
  const resumes = resumesRes.data ?? [];
  const tailorings = tailoringsRes.data ?? [];
  const isPro = profile?.subscription.startsWith("pro_");

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card padding="sm">
          <p className="text-sm text-gray-500">Plan</p>
          <p className="mt-1 text-lg font-semibold">
            {isPro ? (
              <Badge variant="success">Pro</Badge>
            ) : (
              <Badge variant="default">Free</Badge>
            )}
          </p>
        </Card>
        <Card padding="sm">
          <p className="text-sm text-gray-500">Saved Resumes</p>
          <p className="mt-1 text-lg font-semibold text-gray-900">{resumes.length}</p>
        </Card>
        <Card padding="sm">
          <p className="text-sm text-gray-500">Total Tailorings</p>
          <p className="mt-1 text-lg font-semibold text-gray-900">{tailorings.length}</p>
        </Card>
      </div>

      {/* Saved Resumes */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Saved Resumes</h2>
        {resumes.length === 0 ? (
          <Card>
            <p className="text-center text-sm text-gray-500">
              No saved resumes yet.{" "}
              <Link href="/tailor" className="text-primary hover:underline">
                Tailor your first resume
              </Link>{" "}
              to get started.
            </p>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {resumes.map((resume) => (
              <Card key={resume.id} padding="sm">
                <h3 className="font-medium text-gray-900">{resume.name}</h3>
                <p className="mt-1 text-xs text-gray-400">
                  Updated {formatDate(resume.updated_at)}
                </p>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Recent Tailorings */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Tailorings</h2>
          <Link href="/dashboard/history" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
        {tailorings.length === 0 ? (
          <Card>
            <p className="text-center text-sm text-gray-500">
              No tailorings yet. Start by{" "}
              <Link href="/tailor" className="text-primary hover:underline">
                tailoring a resume
              </Link>
              .
            </p>
          </Card>
        ) : (
          <div className="space-y-3">
            {tailorings.map((t) => (
              <Card key={t.id} padding="sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">
                      {t.job_title ?? "Untitled Position"}
                      {t.company_name && (
                        <span className="text-gray-500"> at {t.company_name}</span>
                      )}
                    </p>
                    <p className="text-xs text-gray-400">{formatDate(t.created_at)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">
                      <span className="text-gray-400">{t.original_score}%</span>
                      {" → "}
                      <span className="font-semibold text-match-high">{t.tailored_score}%</span>
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
