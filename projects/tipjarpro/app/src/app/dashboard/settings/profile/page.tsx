"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import clsx from "clsx";

const profileSchema = z.object({
  displayName: z.string().min(1).max(60),
  bio: z.string().max(500).optional(),
  monthlyGoal: z.string().optional(),
  goalLabel: z.string().max(100).optional(),
  pageTheme: z.enum(["light", "dark", "warm", "minimal"]),
  showSupporterCount: z.boolean(),
  showRecentSupporters: z.boolean(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const themes = [
  { value: "light", label: "Light", description: "Clean white + indigo" },
  { value: "dark", label: "Dark", description: "Slate dark + indigo" },
  { value: "warm", label: "Warm", description: "Cream white + amber" },
  { value: "minimal", label: "Minimal", description: "Pure white, hairline borders" },
] as const;

export default function ProfileSettingsPage() {
  const supabase = createClient();
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      pageTheme: "light",
      showSupporterCount: true,
      showRecentSupporters: true,
    },
  });

  const selectedTheme = watch("pageTheme");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: creator } = await supabase
      .from("creators")
      .select("*")
      .eq("id", user.id)
      .single();

    if (creator) {
      setSlug(creator.slug);
      reset({
        displayName: creator.display_name,
        bio: creator.bio ?? "",
        monthlyGoal: creator.monthly_goal?.toString() ?? "",
        goalLabel: creator.goal_label ?? "",
        pageTheme: creator.page_theme as ProfileFormData["pageTheme"],
        showSupporterCount: creator.show_supporter_count,
        showRecentSupporters: creator.show_recent_supporters,
      });
    }
    setLoading(false);
  }

  async function onSubmit(data: ProfileFormData) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from("creators").update({
      display_name: data.displayName,
      bio: data.bio || null,
      monthly_goal: data.monthlyGoal ? parseFloat(data.monthlyGoal) : null,
      goal_label: data.goalLabel || null,
      page_theme: data.pageTheme,
      show_supporter_count: data.showSupporterCount,
      show_recent_supporters: data.showRecentSupporters,
    }).eq("id", user.id);

    if (error) {
      setMessage({ type: "error", text: error.message });
    } else {
      setMessage({ type: "success", text: "Profile saved!" });
      setTimeout(() => setMessage(null), 3000);
    }
  }

  if (loading) {
    return <div className="h-64 bg-slate-100 rounded-2xl animate-pulse" />;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">Profile settings</h1>
          <p className="text-slate-500 text-sm mt-1">
            Shown on your public page at{" "}
            <a href={`/${slug}`} target="_blank" className="text-indigo-600 hover:underline">
              tipjar.pro/{slug}
            </a>
          </p>
        </div>
      </div>

      {message && (
        <div
          role="alert"
          className={clsx(
            "mb-6 px-4 py-3 rounded-xl text-sm font-medium",
            message.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
          )}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <h2 className="font-semibold text-slate-900 mb-5">Basic info</h2>
          <div className="space-y-4">
            <Input
              label="Display name"
              placeholder="Sofia Illustrates"
              error={errors.displayName?.message}
              {...register("displayName")}
            />
            <Textarea
              label="Bio (optional)"
              placeholder="A short description of who you are and what you create..."
              rows={3}
              charCount={{ current: watch("bio")?.length ?? 0, max: 500 }}
              {...register("bio")}
            />
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-slate-900 mb-5">Monthly goal</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Goal amount (optional)"
              type="number"
              prefix="$"
              placeholder="500"
              hint="Shown as an animated progress bar"
              {...register("monthlyGoal")}
            />
            <Input
              label="Goal label (optional)"
              placeholder="Help me keep creating"
              hint="Displayed above the progress bar"
              {...register("goalLabel")}
            />
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-slate-900 mb-5">Page theme</h2>
          <div className="grid grid-cols-2 gap-3">
            {themes.map(({ value, label, description }) => (
              <label
                key={value}
                className={clsx(
                  "flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors",
                  selectedTheme === value
                    ? "border-indigo-400 bg-indigo-50"
                    : "border-slate-200 hover:border-slate-300"
                )}
              >
                <input
                  type="radio"
                  {...register("pageTheme")}
                  value={value}
                  className="sr-only"
                />
                <div>
                  <p className={clsx("text-sm font-semibold", selectedTheme === value ? "text-indigo-700" : "text-slate-900")}>
                    {label}
                  </p>
                  <p className="text-xs text-slate-500">{description}</p>
                </div>
              </label>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-slate-900 mb-4">Supporter display</h2>
          <div className="space-y-3">
            {([
              { name: "showSupporterCount", label: "Show supporter count", description: "Display total active supporters on your page" },
              { name: "showRecentSupporters", label: "Show recent supporters", description: "Display anonymized names of recent supporters" },
            ] as const).map(({ name, label, description }) => (
              <label key={name} className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register(name)}
                  className="mt-0.5 accent-indigo-600"
                />
                <div>
                  <p className="text-sm font-medium text-slate-900">{label}</p>
                  <p className="text-xs text-slate-500">{description}</p>
                </div>
              </label>
            ))}
          </div>
        </Card>

        <Button type="submit" loading={isSubmitting}>
          Save changes
        </Button>
      </form>
    </div>
  );
}
