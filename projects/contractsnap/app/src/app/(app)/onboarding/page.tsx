"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, ArrowRight, Building2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";

interface OnboardingForm {
  business_name: string;
  full_name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<OnboardingForm>({
    business_name: "",
    full_name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: "",
  });

  function updateField(field: keyof OnboardingForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Placeholder: log form data and redirect
    console.log("Onboarding data:", form);
    setTimeout(() => {
      setLoading(false);
      router.push("/dashboard");
    }, 1000);
  }

  function handleSkip() {
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50">
            <Building2 className="h-7 w-7 text-teal-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            Set up your business profile
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            This info will appear on every contract you create
          </p>
        </div>

        {/* Form */}
        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Business info */}
            <div className="space-y-4">
              <Input
                label="Business name"
                name="business_name"
                placeholder="Acme Design Studio"
                required
                value={form.business_name}
                onChange={(e) => updateField("business_name", e.target.value)}
              />

              <Input
                label="Full name"
                name="full_name"
                placeholder="Jane Smith"
                required
                value={form.full_name}
                onChange={(e) => updateField("full_name", e.target.value)}
              />

              <Input
                label="Email"
                name="email"
                type="email"
                value="you@company.com"
                readOnly
                hint="Linked to your account. Change it in settings."
                className="bg-slate-50 text-slate-400 cursor-not-allowed"
              />

              <Input
                label="Phone"
                name="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
              />
            </div>

            {/* Address */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-slate-700">
                Business address
              </p>

              <Input
                name="street"
                placeholder="Street address"
                value={form.street}
                onChange={(e) => updateField("street", e.target.value)}
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  name="city"
                  placeholder="City"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                />
                <Input
                  name="state"
                  placeholder="State"
                  value={form.state}
                  onChange={(e) => updateField("state", e.target.value)}
                />
              </div>

              <div className="w-1/2">
                <Input
                  name="zip"
                  placeholder="ZIP code"
                  value={form.zip}
                  onChange={(e) => updateField("zip", e.target.value)}
                />
              </div>
            </div>

            {/* Logo upload */}
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-slate-700">
                Business logo{" "}
                <span className="text-slate-400 font-normal">(optional)</span>
              </p>
              <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-slate-300 hover:border-teal-400 transition-colors bg-slate-50 px-6 py-8 cursor-pointer">
                <div className="text-center">
                  <Upload className="mx-auto h-8 w-8 text-slate-400" />
                  <p className="mt-2 text-sm text-slate-500">
                    <span className="font-medium text-teal-600">
                      Click to upload
                    </span>{" "}
                    or drag and drop
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    PNG, JPG, SVG up to 2 MB
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <Button type="button" variant="ghost" onClick={handleSkip}>
                Skip for now
              </Button>
              <Button type="submit" loading={loading} size="lg">
                Save & Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
