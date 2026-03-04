"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { petSchema } from "@/lib/validators";
import { useUIStore } from "@/stores/ui";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const SPECIES = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
  { value: "rabbit", label: "Rabbit" },
  { value: "bird", label: "Bird" },
  { value: "fish", label: "Fish" },
  { value: "reptile", label: "Reptile" },
  { value: "other", label: "Other" },
];

interface Props { params: Promise<{ id: string }> }

export default function EditPetPage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const addToast = useUIStore((s) => s.addToast);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [clientId, setClientId] = useState("");
  const [form, setForm] = useState({
    name: "", species: "dog", breed: "", birth_date: "",
    vet_name: "", vet_phone: "", vaccination_notes: "",
    feeding_schedule: "", behavior_notes: "", special_notes: "",
  });

  useEffect(() => {
    const supabase = createClient();
    supabase.from("pets").select("*").eq("id", id).single().then(({ data }) => {
      if (data) {
        setClientId(data.client_id);
        setForm({
          name: data.name ?? "",
          species: data.species ?? "dog",
          breed: data.breed ?? "",
          birth_date: data.birth_date ?? "",
          vet_name: data.vet_name ?? "",
          vet_phone: data.vet_phone ?? "",
          vaccination_notes: data.vaccination_notes ?? "",
          feeding_schedule: data.feeding_schedule ?? "",
          behavior_notes: data.behavior_notes ?? "",
          special_notes: data.special_notes ?? "",
        });
      }
      setLoading(false);
    });
  }, [id]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = petSchema.safeParse(form);
    if (!result.success) return;
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase.from("pets").update(result.data).eq("id", id);
    if (error) {
      addToast(error.message, "error");
    } else {
      addToast("Pet updated!", "success");
      router.push(clientId ? `/clients/${clientId}` : `/pets/${id}`);
    }
    setSaving(false);
  };

  if (loading) return <div className="text-sm text-warm-600">Loading...</div>;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href={`/pets/${id}`} className="text-warm-400 hover:text-warm-900 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title">Edit Pet</h1>
      </div>
      <Card padding="lg">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Pet name *" value={form.name} onChange={set("name")} required />
            <Select label="Species *" value={form.species} onChange={set("species")} options={SPECIES} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Breed" value={form.breed} onChange={set("breed")} />
            <Input label="Date of birth" type="date" value={form.birth_date} onChange={set("birth_date")} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Vet name" value={form.vet_name} onChange={set("vet_name")} />
            <Input label="Vet phone" type="tel" value={form.vet_phone} onChange={set("vet_phone")} />
          </div>
          <Textarea label="Vaccination notes" value={form.vaccination_notes} onChange={set("vaccination_notes")} rows={2} />
          <Textarea label="Feeding schedule" value={form.feeding_schedule} onChange={set("feeding_schedule")} rows={2} />
          <Textarea label="Behavior notes" value={form.behavior_notes} onChange={set("behavior_notes")} rows={2} />
          <Textarea label="Special notes / medications" value={form.special_notes} onChange={set("special_notes")} rows={2} />
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={saving}>Save changes</Button>
            <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
