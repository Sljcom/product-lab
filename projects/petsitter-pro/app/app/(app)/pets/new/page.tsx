"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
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

function NewPetForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const clientId = searchParams.get("client_id") ?? "";
  const addToast = useUIStore((s) => s.addToast);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "", species: "dog", breed: "", birth_date: "",
    vet_name: "", vet_phone: "", vaccination_notes: "",
    feeding_schedule: "", behavior_notes: "", special_notes: "",
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = petSchema.safeParse(form);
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
    const { data, error } = await supabase.from("pets").insert({
      ...result.data,
      client_id: clientId,
      sitter_id: user.id,
    }).select("id").single();
    if (error) {
      addToast(error.message, "error");
      setLoading(false);
    } else {
      addToast("Pet added!", "success");
      router.push(clientId ? `/clients/${clientId}` : `/pets/${data.id}`);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href={clientId ? `/clients/${clientId}` : "/clients"} className="text-warm-400 hover:text-warm-900 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="section-title">Add Pet</h1>
      </div>
      <Card padding="lg">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Pet name *" value={form.name} onChange={set("name")} error={errors.name} required />
            <Select label="Species *" value={form.species} onChange={set("species")} options={SPECIES} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Breed" value={form.breed} onChange={set("breed")} error={errors.breed} />
            <Input label="Date of birth" type="date" value={form.birth_date} onChange={set("birth_date")} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Vet name" value={form.vet_name} onChange={set("vet_name")} />
            <Input label="Vet phone" type="tel" value={form.vet_phone} onChange={set("vet_phone")} />
          </div>
          <Textarea label="Vaccination notes" value={form.vaccination_notes} onChange={set("vaccination_notes")} rows={2} />
          <Textarea label="Feeding schedule" value={form.feeding_schedule} onChange={set("feeding_schedule")} rows={2} placeholder="E.g., 1 cup dry food, twice daily at 7am and 6pm" />
          <Textarea label="Behavior notes" value={form.behavior_notes} onChange={set("behavior_notes")} rows={2} placeholder="E.g., shy with strangers, loves fetch, gets anxious in car" />
          <Textarea label="Special notes / medications" value={form.special_notes} onChange={set("special_notes")} rows={2} placeholder="Medications, allergies, routines..." />
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={loading}>Save pet</Button>
            <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default function NewPetPage() {
  return (
    <Suspense fallback={<div className="text-sm text-warm-600">Loading...</div>}>
      <NewPetForm />
    </Suspense>
  );
}
