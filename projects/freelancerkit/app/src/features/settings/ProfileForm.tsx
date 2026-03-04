import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "@/lib/schemas";
import { CURRENCIES, PAYMENT_TERMS } from "@/lib/constants";
import { useProfile } from "./useSettings";
import type { ProfileFormData } from "@/types/profile";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Spinner from "@/components/ui/Spinner";

function ProfileForm() {
  const { query, update } = useProfile();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    if (query.data) {
      reset({
        business_name: query.data.business_name ?? "",
        default_currency: query.data.default_currency,
        default_payment_terms: query.data.default_payment_terms,
        invoice_prefix: query.data.invoice_prefix,
        invoice_next_number: query.data.invoice_next_number,
        reminder_enabled: query.data.reminder_enabled,
        reminder_days: query.data.reminder_days,
      });
    }
  }, [query.data, reset]);

  if (query.isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Spinner />
      </div>
    );
  }

  function onSubmit(data: ProfileFormData) {
    update.mutate(data);
  }

  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Business Profile
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Business Name"
          {...register("business_name")}
          error={errors.business_name?.message}
          placeholder="Your business name"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Default Currency"
            options={CURRENCIES.map((c) => ({
              value: c.value,
              label: c.label,
            }))}
            {...register("default_currency")}
            error={errors.default_currency?.message}
          />
          <Select
            label="Default Payment Terms"
            options={PAYMENT_TERMS.map((t) => ({
              value: String(t.value),
              label: t.label,
            }))}
            {...register("default_payment_terms", { valueAsNumber: true })}
            error={errors.default_payment_terms?.message}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Invoice Prefix"
            {...register("invoice_prefix")}
            error={errors.invoice_prefix?.message}
            placeholder="INV"
          />
          <Input
            label="Next Invoice Number"
            type="number"
            min="1"
            {...register("invoice_next_number", { valueAsNumber: true })}
            error={errors.invoice_next_number?.message}
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="reminder_enabled"
            {...register("reminder_enabled")}
            className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <label
            htmlFor="reminder_enabled"
            className="text-sm font-medium text-gray-700"
          >
            Enable automatic payment reminders
          </label>
        </div>

        {isDirty && (
          <Button type="submit" loading={update.isPending}>
            Save Changes
          </Button>
        )}
      </form>
    </Card>
  );
}

export default ProfileForm;
