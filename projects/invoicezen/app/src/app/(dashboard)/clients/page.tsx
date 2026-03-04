import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ClientsContent } from "./ClientsContent";

export const metadata = { title: "Clients" };

export default async function ClientsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: clients } = await supabase
    .from("clients")
    .select("*")
    .eq("user_id", user.id)
    .eq("archived", false)
    .order("created_at", { ascending: false });

  return <ClientsContent clients={clients ?? []} />;
}
