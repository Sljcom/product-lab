import Sidebar from "@/components/layout/Sidebar";
import BottomNav from "@/components/layout/BottomNav";
import Header from "@/components/layout/Header";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // In production, fetch user profile from Supabase
  const mockUser = {
    avatar: null,
    name: "Demo User",
    plan: "free" as const,
  };

  return (
    <div className="flex h-screen bg-surface-bg">
      <Sidebar
        userAvatar={mockUser.avatar}
        userName={mockUser.name}
        plan={mockUser.plan}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
