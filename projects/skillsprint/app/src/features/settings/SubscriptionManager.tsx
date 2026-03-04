import { useAuthStore } from "@/stores/authStore";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Check } from "lucide-react";
import { PRO_PRICE_MONTHLY, PRO_PRICE_YEARLY } from "@/types/user";

export function SubscriptionManager() {
  const profile = useAuthStore((s) => s.profile);
  const isPro = profile?.subscription_tier === "pro";

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Subscription</h2>
        <Badge variant={isPro ? "primary" : "default"}>
          {isPro ? "Pro" : "Free"}
        </Badge>
      </div>

      {isPro ? (
        <div className="flex flex-col gap-3">
          <p className="text-gray-600">
            You&apos;re on the Pro plan. Thank you for supporting SkillSprint!
          </p>
          <div className="rounded-lg bg-primary-50 p-3 text-sm text-primary-700">
            <p className="font-medium">Pro Benefits:</p>
            <ul className="mt-1 space-y-1">
              <li className="flex items-center gap-2">
                <Check className="size-4" /> Unlimited active sprints
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4" /> Ad-free experience
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4" /> Weekly streak freeze
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <p className="text-gray-600">
            Upgrade to Pro for unlimited sprints and an ad-free experience.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-2xl font-bold text-gray-900">
                ${PRO_PRICE_MONTHLY}
              </p>
              <p className="text-sm text-gray-500">/month</p>
            </div>
            <div className="rounded-xl border-2 border-primary-500 bg-primary-50 p-4 text-center">
              <p className="text-2xl font-bold text-primary-700">
                ${PRO_PRICE_YEARLY}
              </p>
              <p className="text-sm text-primary-600">/year (save 37%)</p>
            </div>
          </div>

          <Button className="w-full">Upgrade to Pro</Button>
          <p className="text-center text-xs text-gray-400">
            Powered by Stripe. Cancel anytime.
          </p>
        </div>
      )}
    </Card>
  );
}
