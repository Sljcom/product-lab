import type { Metadata } from "next";
import { createServerSupabase } from "@/lib/supabase/server";
import SubscriptionCard from "./SubscriptionCard";
import DataExport from "./DataExport";
import DeleteAccount from "./DeleteAccount";

export const metadata: Metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const supabase = await createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="max-w-2xl space-y-8">
      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Account</h2>
        <div className="space-y-2 text-sm">
          <p>
            <span className="text-gray-500">Email:</span>{" "}
            <span className="font-medium">{user.email}</span>
          </p>
          <p>
            <span className="text-gray-500">Name:</span>{" "}
            <span className="font-medium">{profile?.name ?? "—"}</span>
          </p>
        </div>
      </section>

      <SubscriptionCard
        subscription={profile?.subscription ?? "free"}
        stripeCustomerId={profile?.stripe_customer_id ?? null}
      />

      <DataExport />

      <DeleteAccount />
    </div>
  );
}
