"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { bookingSchema, type BookingFormData } from "@/lib/validators";
import { useUIStore } from "@/stores/ui";
import { SERVICE_TYPES, SERVICE_LABELS } from "@/types/booking";
import type { Client, Pet } from "@/types/client";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewBookingPage() {
  const router = useRouter();
  const addToast = useUIStore((s) => s.addToast);
  const [loading, setLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPets, setSelectedPets] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<Partial<BookingFormData>>({
    client_id: "",
    service_type: "walk",
    start_time: "",
    end_time: "",
    price: 0,
  });

  useEffect(() => {
    const supabase = createClient();
    supabase.from("clients").select("*").order("name").then(({ data }) => setClients(data ?? []));
  }, []);

  useEffect(() => {
    if (!form.client_id) { setPets([]); setSelectedPets([]); return; }
    const supabase = createClient();
    supabase.from("pets").select("*").eq("client_id", form.client_id).order("name").then(({ data }) => setPets(data ?? []));
    setSelectedPets([]);
  }, [form.client_id]);

  const set = (k: keyof BookingFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [k]: k === "price" ? parseFloat(e.target.value) || 0 : e.target.value }));

  const togglePet = (petId: string) =>
    setSelectedPets((prev) => prev.includes(petId) ? prev.filter((id) => id !== petId) : [...prev, petId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, pet_ids: selectedPets };
    const result = bookingSchema.safeParse(payload);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) fieldErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login"); return; }
    const { data, error } = await supabase.from("bookings").insert({
      ...result.data,
      sitter_id: user.id,
      status: "upcoming",
    }).select("id").single();
    if (error) {
      addToast(error.message, "error");
      setLoading(false);
    } else {
      addToast("Booking created!", "success");
      router.push(`/bookings/${data.id}`);
    }
  };

  const clientOptions = clients.map((c) => ({ value: c.id, label: c.name }));
  const serviceOptions = SERVICE_TYPES.map((s) => ({ value: s, label: SERVICE_LABELS[s] }));

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/calendar" className="text-warm-400 hover:text-warm-900 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title">New Booking</h1>
      </div>
      <Card padding="lg">
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <Select
            label="Client *"
            options={clientOptions}
            placeholder="Select a client..."
            value={form.client_id ?? ""}
            onChange={(e) => setForm((prev) => ({ ...prev, client_id: e.target.value }))}
            error={errors.client_id}
          />
          {pets.length > 0 && (
            <div>
              <p className="text-sm font-medium text-warm-600 mb-2">Pets *</p>
              <div className="flex flex-wrap gap-2">
                {pets.map((pet) => (
                  <button
                    key={pet.id}
                    type="button"
                    onClick={() => togglePet(pet.id)}
                    className={`px-3 py-1.5 rounded-xl text-sm font-medium border transition-colors ${
                      selectedPets.includes(pet.id)
                        ? "bg-teal text-white border-teal"
                        : "bg-white text-warm-700 border-warm-200 hover:border-teal"
                    }`}
                    aria-pressed={selectedPets.includes(pet.id)}
                  >
                    {pet.name}
                  </button>
                ))}
              </div>
              {errors.pet_ids && <p className="text-xs text-danger mt-1" role="alert">{errors.pet_ids}</p>}
            </div>
          )}
          <Select
            label="Service type *"
            options={serviceOptions}
            value={form.service_type ?? "walk"}
            onChange={set("service_type")}
            error={errors.service_type}
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Start *"
              type="datetime-local"
              value={form.start_time ?? ""}
              onChange={set("start_time")}
              error={errors.start_time}
            />
            <Input
              label="End *"
              type="datetime-local"
              value={form.end_time ?? ""}
              onChange={set("end_time")}
              error={errors.end_time}
            />
          </div>
          <Input
            label="Price ($) *"
            type="number"
            min="0"
            step="0.01"
            value={form.price ?? 0}
            onChange={set("price")}
            error={errors.price}
          />
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={loading}>Create booking</Button>
            <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
