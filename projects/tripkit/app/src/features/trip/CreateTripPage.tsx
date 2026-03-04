import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/core/supabase/client";
import { db } from "@/core/db/dexie";
import { addToSyncQueue } from "@/core/db/sync";
import { useAuth } from "@/core/auth/useAuth";
import { PageContainer } from "@/components/layout/PageContainer";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const createTripSchema = z.object({
  name: z.string().min(1, "Trip name is required").max(100),
  destination: z.string().min(1, "Destination is required").max(200),
  start_date: z.string().min(1, "Start date is required"),
  end_date: z.string().min(1, "End date is required"),
  description: z.string().max(500).optional(),
}).refine((data) => new Date(data.end_date) >= new Date(data.start_date), {
  message: "End date must be after start date",
  path: ["end_date"],
});

type CreateTripData = z.infer<typeof createTripSchema>;

export function CreateTripPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateTripData>({
    resolver: zodResolver(createTripSchema),
  });

  async function onSubmit(data: CreateTripData) {
    if (!user) return;

    const tripId = crypto.randomUUID();
    const inviteToken = crypto.randomUUID().slice(0, 8);
    const now = new Date().toISOString();

    const trip = {
      id: tripId,
      name: data.name,
      destination: data.destination,
      start_date: data.start_date,
      end_date: data.end_date,
      description: data.description ?? "",
      cover_url: null,
      created_by: user.id,
      invite_token: inviteToken,
      created_at: now,
      updated_at: now,
    };

    // Save locally first
    await db.trips.put(trip);

    // Sync to server if online
    if (navigator.onLine) {
      const { error } = await supabase.from("trips").insert(trip);
      if (!error) {
        await supabase.from("trip_members").insert({
          trip_id: tripId,
          user_id: user.id,
          role: "owner",
          joined_at: now,
        });
      }
    } else {
      addToSyncQueue({ table: "trips", operation: "insert", data: trip });
    }

    navigate(`/trips/${tripId}`);
  }

  return (
    <PageContainer title="Create Trip" subtitle="Plan your next adventure">
      <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="mx-auto max-w-lg space-y-4">
        <Input
          label="Trip Name"
          placeholder="e.g., Summer in Portugal"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Destination"
          placeholder="e.g., Lisbon, Portugal"
          error={errors.destination?.message}
          {...register("destination")}
        />
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Start Date"
            type="date"
            error={errors.start_date?.message}
            {...register("start_date")}
          />
          <Input
            label="End Date"
            type="date"
            error={errors.end_date?.message}
            {...register("end_date")}
          />
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Description (optional)</label>
          <textarea
            placeholder="What's this trip about?"
            className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            rows={3}
            {...register("description")}
          />
        </div>
        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Trip"}
          </Button>
        </div>
      </form>
    </PageContainer>
  );
}
