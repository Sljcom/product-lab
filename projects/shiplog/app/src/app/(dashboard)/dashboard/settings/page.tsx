import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Topbar } from "@/components/layout/Topbar";
import { getProfile } from "@/lib/actions/projects";
import { SettingsForm } from "./SettingsForm";

export const metadata: Metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const profile = await getProfile();
  if (!profile) redirect("/auth/login");

  return (
    <>
      <Topbar
        title="Account Settings"
        description="Manage your profile and data"
      />
      <div className="mx-auto max-w-2xl space-y-6 p-6">
        <SettingsForm profile={profile} />
      </div>
    </>
  );
}
