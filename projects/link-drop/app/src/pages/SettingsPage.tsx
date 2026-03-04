import { AuthGuard } from "@/features/auth/AuthGuard";
import { Sidebar } from "@/components/Sidebar";
import { SettingsView } from "@/features/profile/SettingsView";

export function SettingsPage() {
  return (
    <AuthGuard>
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <Sidebar />
        <main className="flex-1 p-6 lg:ml-64">
          <SettingsView />
        </main>
      </div>
    </AuthGuard>
  );
}
