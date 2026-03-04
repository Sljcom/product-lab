import { AuthGuard } from "@/features/auth/AuthGuard";
import { Sidebar } from "@/components/Sidebar";
import { ProfileView } from "@/features/profile/ProfileView";

export function ProfilePage() {
  return (
    <AuthGuard>
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <Sidebar />
        <main className="flex-1 p-6 lg:ml-64">
          <ProfileView />
        </main>
      </div>
    </AuthGuard>
  );
}
