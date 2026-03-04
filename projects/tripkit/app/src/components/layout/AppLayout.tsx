import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";
import { OfflineBanner } from "@/components/ui/OfflineBanner";

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <OfflineBanner />
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <Outlet />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
