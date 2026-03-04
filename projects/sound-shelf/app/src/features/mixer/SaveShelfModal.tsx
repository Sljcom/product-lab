import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Globe, Lock } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { useMixerStore } from "@/stores/useMixerStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { supabase } from "@/lib/supabase";
import type { ShelfVisibility } from "@/types/shelf";

const schema = z.object({
  name: z.string().min(1, "Name is required").max(60, "Max 60 characters"),
  visibility: z.enum(["public", "private"] as const),
});

type FormData = z.infer<typeof schema>;

interface SaveShelfModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (shelfId: string) => void;
}

function SaveShelfModal({ isOpen, onClose, onSaved }: SaveShelfModalProps) {
  const { activeSounds } = useMixerStore();
  const { user, plan } = useAuthStore();
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", visibility: "public" },
  });

  async function onSubmit(data: FormData) {
    if (!user) return;
    setError(null);

    const soundsPayload = Object.values(activeSounds).map((s) => ({
      id: s.soundId,
      volume: s.volume,
    }));

    const slug = `${data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${Math.random().toString(36).slice(2, 7)}`;

    const { data: shelf, error: dbError } = await supabase
      .from("shelves")
      .insert({
        user_id: user.id,
        name: data.name,
        slug,
        sounds: soundsPayload,
        visibility: plan === "pro" || plan === "business"
          ? (data.visibility as ShelfVisibility)
          : "public",
      })
      .select("id")
      .single();

    if (dbError) {
      setError(dbError.message);
      return;
    }

    reset();
    onClose();
    if (shelf) onSaved(shelf.id as string);
  }

  if (!user) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Save your shelf">
        <div className="text-center py-4">
          <p className="text-slate-400 mb-6">
            Create a free account to save your mix and share it with others.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              to="/signup"
              className="block w-full rounded-lg bg-amber-500 py-2 text-center font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
              onClick={onClose}
            >
              Create free account
            </Link>
            <Link
              to="/login"
              className="block w-full rounded-lg border border-slate-700 py-2 text-center text-slate-300 hover:bg-slate-800 transition-colors"
              onClick={onClose}
            >
              Log in
            </Link>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Save your shelf">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Shelf name
          </label>
          <input
            {...register("name")}
            placeholder='e.g. "Rainy Tokyo Coding"'
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder:text-slate-600 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
          )}
        </div>

        {(plan === "pro" || plan === "business") && (
          <div>
            <p className="text-sm font-medium text-slate-300 mb-2">Visibility</p>
            <div className="flex gap-3">
              <label className="flex flex-1 items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 cursor-pointer hover:border-slate-600 has-[:checked]:border-amber-500 has-[:checked]:bg-amber-500/10">
                <input type="radio" value="public" {...register("visibility")} className="sr-only" />
                <Globe className="size-4 text-amber-400" />
                <span className="text-sm text-slate-300">Public</span>
              </label>
              <label className="flex flex-1 items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 cursor-pointer hover:border-slate-600 has-[:checked]:border-amber-500 has-[:checked]:bg-amber-500/10">
                <input type="radio" value="private" {...register("visibility")} className="sr-only" />
                <Lock className="size-4 text-slate-400" />
                <span className="text-sm text-slate-300">Private</span>
              </label>
            </div>
          </div>
        )}

        {error && (
          <p className="text-sm text-red-400 bg-red-950/30 border border-red-800/40 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <div className="flex gap-3 pt-1">
          <Button variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} className="flex-1">
            Save shelf
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default SaveShelfModal;
