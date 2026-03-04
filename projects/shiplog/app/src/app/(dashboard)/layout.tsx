import { Sidebar } from "@/components/layout/Sidebar";
import { CookieConsent } from "@/components/ui/CookieConsent";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900">
      <Sidebar />
      <div className="ml-60">{children}</div>
      <CookieConsent />
    </div>
  );
}
