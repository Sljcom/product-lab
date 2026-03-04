import type { Metadata } from "next";
import { createServerSupabase } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tailoring History",
};

export default async function HistoryPage() {
  const supabase = await createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: tailorings } = await supabase
    .from("tailorings")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const items = tailorings ?? [];

  return (
    <div>
      <h2 className="mb-6 text-lg font-semibold text-gray-900">
        Tailoring History ({items.length})
      </h2>

      {items.length === 0 ? (
        <Card>
          <p className="text-center text-sm text-gray-500">
            No tailoring history yet. Your tailorings will appear here.
          </p>
        </Card>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-500">Position</th>
                <th className="px-4 py-3 font-medium text-gray-500">Company</th>
                <th className="px-4 py-3 font-medium text-gray-500">Score</th>
                <th className="px-4 py-3 font-medium text-gray-500">Improvement</th>
                <th className="px-4 py-3 font-medium text-gray-500">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((t) => {
                const improvement = t.tailored_score - t.original_score;
                return (
                  <tr key={t.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {t.job_title ?? "Untitled"}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {t.company_name ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-gray-400">{t.original_score}%</span>
                      {" → "}
                      <span className="font-semibold text-match-high">
                        {t.tailored_score}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={improvement > 20 ? "success" : improvement > 0 ? "info" : "default"}>
                        +{improvement}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-gray-400">
                      {formatDate(t.created_at)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
