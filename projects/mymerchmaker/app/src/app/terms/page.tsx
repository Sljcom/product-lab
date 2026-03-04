import type { Metadata } from "next";
import { APP_NAME } from "@/lib/constants";
import { TermsPageClient } from "./TermsPageClient";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${APP_NAME}.`,
};

export default function TermsPage() {
  return <TermsPageClient />;
}
