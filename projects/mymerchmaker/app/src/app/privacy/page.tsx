import type { Metadata } from "next";
import { APP_NAME } from "@/lib/constants";
import { PrivacyPageClient } from "./PrivacyPageClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${APP_NAME} — how we collect, use, and protect your data.`,
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
