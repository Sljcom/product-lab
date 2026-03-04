"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taxProfileSchema } from "@/lib/schemas";
import type { TaxProfileFormData } from "@/types/tax";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { LogoWordmark } from "@/components/illustrations/Logo";
import { TaxReminder } from "@/components/illustrations/TaxReminder";

const FILING_STATUS_OPTIONS = [
  { value: "single", label: "Single" },
  { value: "mfj", label: "Married Filing Jointly" },
  { value: "hoh", label: "Head of Household" },
];

const US_STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"];

export default function TaxProfileOnboardingPage() {
  const router = useRouter();
  const supabase = createClient();
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<TaxProfileFormData>({
    resolver: zodResolver(taxProfileSchema),
    defaultValues: {
      filing_status: "single",
      w2_income_estimate: 0,
      state: "CA",
    },
  });

  const onSubmit = async (data: TaxProfileFormData) => {
    setServerError(null);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login"); return; }

    const { error } = await supabase.from("tax_profiles").upsert({
      user_id: user.id,
      ...data,
    });

    if (error) { setServerError("Failed to save tax profile. Please try again."); return; }
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 py-12">
      <div className="mb-6">
        <LogoWordmark />
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-card p-6">
        <div className="flex flex-col items-center text-center mb-6">
          <TaxReminder className="w-24 h-24 mb-3" />
          <h1 className="text-xl font-bold text-gray-900">Set up your tax profile</h1>
          <p className="text-sm text-gray-500 mt-1">
            This helps us estimate your quarterly taxes accurately. You can change this anytime.
          </p>
        </div>

        {serverError && (
          <div className="mb-4 p-3 bg-red-50 border border-expense rounded-lg text-sm text-expense" role="alert">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Select
            label="Filing status"
            options={FILING_STATUS_OPTIONS}
            error={errors.filing_status?.message}
            {...register("filing_status")}
          />

          <Input
            label="Annual W-2 income estimate (optional)"
            type="number"
            min="0"
            step="1000"
            hint="If you also have a W-2 job, enter your estimated annual salary. Leave as 0 if gig-only."
            error={errors.w2_income_estimate?.message}
            {...register("w2_income_estimate", { valueAsNumber: true })}
          />

          <Select
            label="State"
            options={US_STATES.map((s) => ({ value: s, label: s }))}
            hint="Used for state tax disclaimers (state-level calculations coming soon)."
            error={errors.state?.message}
            {...register("state")}
          />

          <Button type="submit" loading={isSubmitting} className="w-full" size="lg">
            Save and go to dashboard
          </Button>
        </form>

        <button
          onClick={() => router.push("/dashboard")}
          className="w-full text-center text-sm text-gray-400 mt-3 hover:text-gray-600 transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
