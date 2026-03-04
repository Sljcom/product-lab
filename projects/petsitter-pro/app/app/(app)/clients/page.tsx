import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import EmptyClients from "@/components/illustrations/EmptyClients";
import { Plus, Phone, Mail, ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Clients" };

export default async function ClientsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: clients } = await supabase
    .from("clients")
    .select("id, name, email, phone, created_at, pets(id, name, species)")
    .eq("sitter_id", user.id)
    .order("name", { ascending: true });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Clients</h1>
          <p className="text-sm text-warm-600 mt-0.5">{clients?.length ?? 0} client{clients?.length !== 1 ? "s" : ""}</p>
        </div>
        <Link href="/clients/new" className="inline-flex items-center gap-2 bg-teal text-white font-semibold px-3 py-1.5 rounded-xl text-sm hover:bg-teal-dark transition-colors">
          <Plus size={16} aria-hidden="true" /> Add client
        </Link>
      </div>

      {!clients || clients.length === 0 ? (
        <EmptyState
          illustration={<EmptyClients />}
          title="No clients yet"
          description="Add your first client to start managing bookings and invoices."
          action={
            <Link href="/clients/new" className="inline-flex items-center gap-2 bg-teal text-white font-semibold px-4 py-2 rounded-xl text-sm hover:bg-teal-dark transition-colors">
              <Plus size={16} /> Add first client
            </Link>
          }
        />
      ) : (
        <div className="space-y-2">
          {clients.map((client) => {
            const pets = client.pets as { id: string; name: string; species: string }[];
            return (
              <Link key={client.id} href={`/clients/${client.id}`}>
                <Card hover as="article" padding="sm">
                  <div className="flex items-center gap-4">
                    <Avatar name={client.name} size="md" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-warm-900">{client.name}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-0.5">
                        {client.email && (
                          <span className="flex items-center gap-1 text-xs text-warm-600">
                            <Mail size={11} aria-hidden="true" /> {client.email}
                          </span>
                        )}
                        {client.phone && (
                          <span className="flex items-center gap-1 text-xs text-warm-600">
                            <Phone size={11} aria-hidden="true" /> {client.phone}
                          </span>
                        )}
                      </div>
                      {pets && pets.length > 0 && (
                        <p className="text-xs text-warm-400 mt-0.5">
                          {pets.map((p) => p.name).join(", ")}
                        </p>
                      )}
                    </div>
                    <ChevronRight size={16} className="text-warm-300 shrink-0" aria-hidden="true" />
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
