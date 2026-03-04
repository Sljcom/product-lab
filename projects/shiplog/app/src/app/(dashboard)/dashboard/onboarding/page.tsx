import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Welcome to ShipLog",
};

export default function OnboardingPage() {
  // In production, check if user already has projects — if so, redirect
  // For now, redirect to new project page
  redirect("/dashboard/projects/new");
}
