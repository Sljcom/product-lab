import { AuthGuard } from "@/features/auth/AuthGuard";
import { Sidebar } from "@/components/Sidebar";
import { DashboardView } from "@/features/dashboard/DashboardView";

export function DashboardPage() {
  return (
    <AuthGuard>
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <Sidebar />
        <main className="flex-1 p-6 lg:ml-64">
          <div className="mx-auto max-w-4xl">
            <DashboardView />
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
