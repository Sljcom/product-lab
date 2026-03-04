import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [profileRes, resumesRes, tailoringsRes] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).single(),
      supabase.from("resumes").select("*").eq("user_id", user.id),
      supabase.from("tailorings").select("*").eq("user_id", user.id),
    ]);

    const exportData = {
      exportDate: new Date().toISOString(),
      profile: profileRes.data,
      resumes: resumesRes.data,
      tailorings: tailoringsRes.data,
    };

    return NextResponse.json(exportData, {
      headers: {
        "Content-Disposition": `attachment; filename="resumeforge-data-${Date.now()}.json"`,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to export data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
