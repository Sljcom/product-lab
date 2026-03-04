"use client";

import { useState } from "react";
import { setupProfile } from "@/actions/profile";
import { Logo } from "@/components/icons/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CURRENCIES, PAYMENT_TERMS_OPTIONS } from "@/lib/constants";
import { ArrowRight, Loader2, Building2 } from "lucide-react";

export default function OnboardingPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);
    try {
      const result = await setupProfile(formData);
      if (result?.error) {
        setError(result.error);
      }
    } catch {
      // redirect throws in server action — this is expected
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAFBFC] px-4">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <Logo size="lg" showText className="justify-center" />
          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Set up your business
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            This info appears on your invoices. You can change it anytime.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-danger-50 p-3 text-sm text-danger-700">
            {error}
          </div>
        )}

        <form action={handleSubmit} className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2 text-gray-900">
              <Building2 className="h-5 w-5 text-primary-600" />
              <h2 className="font-semibold">Business Details</h2>
            </div>

            <div className="space-y-4">
              <Input
                label="Business Name"
                name="business_name"
                placeholder="Your Business Name"
                required
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Email"
                  name="business_email"
                  type="email"
                  placeholder="you@business.com"
                />
                <Input
                  label="Phone"
                  name="business_phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <Input
                label="Street Address"
                name="street"
                placeholder="123 Main St"
              />

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Input label="City" name="city" placeholder="City" />
                <Input label="State" name="state" placeholder="ST" />
                <Input label="ZIP" name="zip" placeholder="00000" />
                <Input label="Country" name="country" placeholder="US" />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-semibold text-gray-900">Defaults</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Select
                label="Currency"
                name="default_currency"
                options={CURRENCIES.map(c => ({ value: c.value, label: c.label }))}
              />
              <Input
                label="Tax Rate (%)"
                name="default_tax_rate"
                type="number"
                placeholder="0"
                defaultValue="0"
              />
              <Select
                label="Payment Terms"
                name="default_payment_terms"
                options={PAYMENT_TERMS_OPTIONS.map(t => ({ value: t.value, label: t.label }))}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                Save & Create My First Invoice
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
