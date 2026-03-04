import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import Card from "@/components/ui/Card";
import { ArrowLeft, Edit, PawPrint, Phone } from "lucide-react";
import type { Metadata } from "next";

interface Props { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("pets").select("name").eq("id", id).single();
  return { title: data?.name ?? "Pet" };
}

export default async function PetDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [petRes, clientRes] = await Promise.all([
    supabase.from("pets").select("*").eq("id", id).eq("sitter_id", user.id).single(),
    supabase.from("pets").select("client_id, clients(id, name)").eq("id", id).single(),
  ]);

  if (!petRes.data) notFound();
  const pet = petRes.data;
  const clientInfo = (clientRes.data?.clients) as unknown as { id: string; name: string } | null;
  const age = pet.birth_date ? Math.floor((Date.now() - new Date(pet.birth_date).getTime()) / (1000 * 60 * 60 * 24 * 365)) : null;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href={clientInfo ? `/clients/${clientInfo.id}` : "/clients"} className="text-warm-400 hover:text-warm-900 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title flex-1 min-w-0 truncate">{pet.name}</h1>
        <Link href={`/pets/${id}/edit`} className="inline-flex items-center gap-1.5 text-sm text-warm-600 font-medium hover:text-warm-900 transition-colors px-3 py-1.5 rounded-xl hover:bg-warm-100">
          <Edit size={14} /> Edit
        </Link>
      </div>

      <Card>
        <div className="flex items-center gap-4 mb-4">
          <div className="h-16 w-16 rounded-2xl bg-teal-50 flex items-center justify-center shrink-0">
            {pet.photo_url ? (
              <img src={pet.photo_url} alt={pet.name} className="h-16 w-16 rounded-2xl object-cover" />
            ) : (
              <PawPrint size={28} className="text-teal" />
            )}
          </div>
          <div>
            <h2 className="font-bold text-xl text-warm-900">{pet.name}</h2>
            <p className="text-warm-600 capitalize">{pet.species}{pet.breed ? ` · ${pet.breed}` : ""}{age !== null ? ` · ${age}y` : ""}</p>
            {clientInfo && (
              <Link href={`/clients/${clientInfo.id}`} className="text-sm text-teal hover:underline">
                {clientInfo.name}
              </Link>
            )}
          </div>
        </div>
        <div className="space-y-4 divide-y divide-warm-100">
          {(pet.vet_name || pet.vet_phone) && (
            <div className="pt-4">
              <p className="text-xs font-medium text-warm-400 uppercase tracking-wide mb-2">Veterinarian</p>
              <p className="text-sm text-warm-700">{pet.vet_name}</p>
              {pet.vet_phone && <p className="flex items-center gap-1 text-sm text-warm-700 mt-0.5"><Phone size={12} /> {pet.vet_phone}</p>}
            </div>
          )}
          {pet.vaccination_notes && (
            <div className="pt-4">
              <p className="text-xs font-medium text-warm-400 uppercase tracking-wide mb-1">Vaccinations</p>
              <p className="text-sm text-warm-700 whitespace-pre-wrap">{pet.vaccination_notes}</p>
            </div>
          )}
          {pet.feeding_schedule && (
            <div className="pt-4">
              <p className="text-xs font-medium text-warm-400 uppercase tracking-wide mb-1">Feeding Schedule</p>
              <p className="text-sm text-warm-700 whitespace-pre-wrap">{pet.feeding_schedule}</p>
            </div>
          )}
          {pet.behavior_notes && (
            <div className="pt-4">
              <p className="text-xs font-medium text-warm-400 uppercase tracking-wide mb-1">Behavior Notes</p>
              <p className="text-sm text-warm-700 whitespace-pre-wrap">{pet.behavior_notes}</p>
            </div>
          )}
          {pet.special_notes && (
            <div className="pt-4">
              <p className="text-xs font-medium text-warm-400 uppercase tracking-wide mb-1">Special Notes / Medications</p>
              <p className="text-sm text-warm-700 whitespace-pre-wrap">{pet.special_notes}</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
