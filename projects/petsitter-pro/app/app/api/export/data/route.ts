import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [clients, pets, bookings, invoices, reports] = await Promise.all([
    supabase.from("clients").select("*").eq("sitter_id", user.id),
    supabase.from("pets").select("*").eq("sitter_id", user.id),
    supabase.from("bookings").select("*").eq("sitter_id", user.id),
    supabase.from("invoices").select("*").eq("sitter_id", user.id),
    supabase.from("visit_reports").select("*").eq("sitter_id", user.id),
  ]);

  const exportData = {
    exported_at: new Date().toISOString(),
    user_id: user.id,
    clients: clients.data ?? [],
    pets: pets.data ?? [],
    bookings: bookings.data ?? [],
    invoices: invoices.data ?? [],
    visit_reports: reports.data ?? [],
  };

  return new NextResponse(JSON.stringify(exportData, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": "attachment; filename=\"petsitterpro-data.json\"",
    },
  });
}
