"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check } from "lucide-react";
import Logo from "@/components/illustrations/Logo";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/client";
import clsx from "clsx";

const step1Schema = z.object({
  displayName: z.string().min(1, "Display name is required").max(60),
  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(30)
    .regex(/^[a-z0-9-]+$/, "Only lowercase letters, numbers, hyphens"),
  bio: z.string().max(500).optional(),
  category: z.string().optional(),
});

const goalSchema = z.object({
  monthlyGoal: z.string().optional(),
  goalLabel: z.string().max(100).optional(),
});

type Step1Data = z.infer<typeof step1Schema>;
type GoalData = z.infer<typeof goalSchema>;

const categories = [
  "Artist", "Developer", "Writer", "Podcaster",
  "Streamer", "Musician", "Educator", "Other",
];

const steps = ["Profile", "Your page", "Set a goal"];

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();
  const [step, setStep] = useState(0);
  const [profileData, setProfileData] = useState<Step1Data | null>(null);
  const [slugAvailable, setSlugAvailable] = useState<boolean | null>(null);
  const [checkingSlug, setCheckingSlug] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form1 = useForm<Step1Data>({ resolver: zodResolver(step1Schema) });
  const form2 = useForm<GoalData>({ resolver: zodResolver(goalSchema) });

  async function checkSlug(slug: string) {
    if (slug.length < 3) { setSlugAvailable(null); return; }
    setCheckingSlug(true);
    const { data } = await supabase
      .from("creators")
      .select("slug")
      .eq("slug", slug)
      .maybeSingle();
    setSlugAvailable(!data);
    setCheckingSlug(false);
  }

  async function onStep1Submit(data: Step1Data) {
    if (!slugAvailable) {
      form1.setError("slug", { message: "This slug is already taken" });
      return;
    }
    setProfileData({ ...data, category: selectedCategory });
    setStep(1);
  }

  async function onFinish(goalData: GoalData) {
    if (!profileData) return;
    setIsSubmitting(true);
    setError(null);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login"); return; }

    const monthlyGoal = goalData.monthlyGoal
      ? parseFloat(goalData.monthlyGoal)
      : null;

    const { error: insertError } = await supabase.from("creators").insert({
      id: user.id,
      display_name: profileData.displayName,
      slug: profileData.slug,
      bio: profileData.bio ?? null,
      category: profileData.category ?? null,
      monthly_goal: monthlyGoal,
      goal_label: goalData.goalLabel ?? null,
    });

    if (insertError) {
      setError(insertError.message);
      setIsSubmitting(false);
      return;
    }

    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="flex justify-center mb-8">
          <Logo size={32} />
        </div>

        {/* Progress steps */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div
                className={clsx(
                  "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                  i < step
                    ? "bg-emerald-500 text-white"
                    : i === step
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-200 text-slate-500"
                )}
                aria-current={i === step ? "step" : undefined}
              >
                {i < step ? <Check size={14} aria-hidden="true" /> : i + 1}
              </div>
              <span className={clsx("text-xs font-medium hidden sm:block", i === step ? "text-indigo-600" : "text-slate-400")}>
                {s}
              </span>
              {i < steps.length - 1 && (
                <div className={clsx("flex-1 h-0.5 mx-1", i < step ? "bg-emerald-300" : "bg-slate-200")} />
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-8">
          {step === 0 && (
            <form onSubmit={form1.handleSubmit(onStep1Submit)} className="space-y-5">
              <div>
                <h1 className="text-xl font-display font-bold text-slate-900">Set up your profile</h1>
                <p className="text-sm text-slate-500 mt-1">This shows on your public support page</p>
              </div>

              <Input
                label="Display name"
                placeholder="Sofia Illustrates"
                error={form1.formState.errors.displayName?.message}
                {...form1.register("displayName")}
              />

              <div>
                <Input
                  label="Page URL"
                  placeholder="sofia-illustrates"
                  prefix="tipjar.pro/"
                  hint="Only lowercase letters, numbers, and hyphens"
                  error={form1.formState.errors.slug?.message}
                  {...form1.register("slug", {
                    onChange: (e) => {
                      const val = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
                      form1.setValue("slug", val);
                      checkSlug(val);
                    },
                  })}
                />
                {slugAvailable === true && (
                  <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                    <Check size={12} aria-hidden="true" /> Available
                  </p>
                )}
                {slugAvailable === false && (
                  <p className="text-xs text-red-600 mt-1" role="alert">This URL is already taken</p>
                )}
                {checkingSlug && (
                  <p className="text-xs text-slate-400 mt-1">Checking availability...</p>
                )}
              </div>

              <Textarea
                label="Bio (optional)"
                placeholder="I create digital art tutorials and prints..."
                rows={3}
                charCount={{ current: form1.watch("bio")?.length ?? 0, max: 500 }}
                {...form1.register("bio")}
              />

              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">
                  Category (optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat === selectedCategory ? "" : cat)}
                      className={clsx(
                        "px-3 py-1.5 rounded-xl text-sm font-medium border transition-colors",
                        selectedCategory === cat
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-white text-slate-700 border-slate-300 hover:border-indigo-300"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" fullWidth size="lg" className="mt-2">
                Continue <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </form>
          )}

          {step === 1 && (
            <form onSubmit={form2.handleSubmit(onFinish)} className="space-y-5">
              <div>
                <h1 className="text-xl font-display font-bold text-slate-900">Set a monthly goal</h1>
                <p className="text-sm text-slate-500 mt-1">
                  Goal bars dramatically increase conversion — skip if you&apos;re not sure yet.
                </p>
              </div>

              <Input
                label="Monthly goal amount (optional)"
                type="number"
                placeholder="500"
                prefix="$"
                hint="e.g. $500/month to keep creating full-time"
                error={form2.formState.errors.monthlyGoal?.message}
                {...form2.register("monthlyGoal")}
              />

              <Input
                label="Goal label (optional)"
                placeholder="Help me keep making tutorials"
                hint="Shown above the progress bar on your page"
                {...form2.register("goalLabel")}
              />

              {error && (
                <p role="alert" className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2">
                  {error}
                </p>
              )}

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setStep(0)}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button type="submit" className="flex-1 sm:flex-none" loading={isSubmitting}>
                  {isSubmitting ? "Creating page..." : "Launch my page"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
