import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your account, privacy preferences, and appearance settings.",
};

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
