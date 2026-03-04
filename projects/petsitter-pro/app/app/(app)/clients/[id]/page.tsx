import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import { ArrowLeft, Edit, Phone, Mail, MapPin, AlertCircle, PawPrint, Plus } from "lucide-react";
import type { Metadata } from "next";

interface Props { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("clients").select("name").eq("id", id).single();
  return { title: data?.name ?? "Client" };
}

export default async function ClientDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [clientRes, petsRes, bookingsRes] = await Promise.all([
    supabase.from("clients").select("*").eq("id", id).eq("sitter_id", user.id).single(),
    supabase.from("pets").select("*").eq("client_id", id).eq("sitter_id", user.id).order("name"),
    supabase.from("bookings").select("id, service_type, start_time, price, status").eq("client_id", id).eq("sitter_id", user.id).order("start_time", { ascending: false }).limit(10),
  ]);

  if (!clientRes.data) notFound();
  const client = clientRes.data;
  const pets = petsRes.data ?? [];
  const bookings = bookingsRes.data ?? [];

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/clients" className="text-warm-400 hover:text-warm-900 transition-colors" aria-label="Back to clients">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title flex-1 min-w-0 truncate">{client.name}</h1>
        <Link href={`/clients/${id}/edit`} className="inline-flex items-center gap-1.5 text-sm text-warm-600 font-medium hover:text-warm-900 transition-colors px-3 py-1.5 rounded-xl hover:bg-warm-100">
          <Edit size={14} /> Edit
        </Link>
      </div>

      {/* Contact Info */}
      <Card>
        <h2 className="font-bold text-warm-900 mb-3">Contact</h2>
        <div className="space-y-2">
          {client.email && <div className="flex items-center gap-2 text-sm text-warm-700"><Mail size={14} className="text-warm-400" /> {client.email}</div>}
          {client.phone && <div className="flex items-center gap-2 text-sm text-warm-700"><Phone size={14} className="text-warm-400" /> {client.phone}</div>}
          {client.address && <div className="flex items-center gap-2 text-sm text-warm-700"><MapPin size={14} className="text-warm-400" /> {client.address}</div>}
          {client.emergency_contact && (
            <div className="flex items-start gap-2 text-sm text-warm-700">
              <AlertCircle size={14} className="text-warm-400 mt-0.5 shrink-0" />
              <span><span className="font-medium">Emergency:</span> {client.emergency_contact}</span>
            </div>
          )}
        </div>
        {(client.key_access_notes || client.billing_notes) && (
          <div className="mt-4 pt-4 border-t border-warm-100 space-y-3">
            {client.key_access_notes && (
              <div>
                <p className="text-xs font-medium text-warm-400 uppercase tracking-wide mb-1">Key / Access Notes</p>
                <p className="text-sm text-warm-700 whitespace-pre-wrap">{client.key_access_notes}</p>
              </div>
            )}
            {client.billing_notes && (
              <div>
                <p className="text-xs font-medium text-warm-400 uppercase tracking-wide mb-1">Billing Notes</p>
                <p className="text-sm text-warm-700 whitespace-pre-wrap">{client.billing_notes}</p>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Pets */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-lg text-warm-900">Pets</h2>
          <Link href={`/pets/new?client_id=${id}`} className="inline-flex items-center gap-1.5 text-sm text-teal font-medium hover:underline">
            <Plus size={14} /> Add pet
          </Link>
        </div>
        {pets.length === 0 ? (
          <Card className="text-center py-8">
            <PawPrint size={24} className="text-warm-300 mx-auto mb-2" />
            <p className="text-sm text-warm-600">No pets added yet.</p>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {pets.map((pet) => (
              <Link key={pet.id} href={`/pets/${pet.id}`}>
                <Card hover as="article" padding="sm">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                      <PawPrint size={18} className="text-teal" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-warm-900">{pet.name}</p>
                      <p className="text-xs text-warm-600 capitalize">{pet.species}{pet.breed ? ` · ${pet.breed}` : ""}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Recent Bookings */}
      {bookings.length > 0 && (
        <div>
          <h2 className="font-bold text-lg text-warm-900 mb-3">Recent Bookings</h2>
          <div className="space-y-2">
            {bookings.map((booking) => (
              <Link key={booking.id} href={`/bookings/${booking.id}`}>
                <Card hover padding="sm" as="article">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-warm-900 text-sm capitalize">{booking.service_type}</p>
                      <p className="text-xs text-warm-600">{formatDate(booking.start_time)}</p>
                    </div>
                    <Badge variant={booking.status === "completed" ? "success" : booking.status === "cancelled" ? "danger" : "teal"}>
                      {booking.status}
                    </Badge>
                    <p className="text-sm font-bold currency text-warm-900 shrink-0">${booking.price.toFixed(2)}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
