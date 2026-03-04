import { Outlet } from "react-router-dom";
import { NavBar } from "./NavBar";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { useAuthStore } from "@/stores/useAuthStore";

export function AppLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <div className="min-h-screen bg-bg">
      <NavBar />
      {isAuthenticated ? (
        <div className="flex">
          <Sidebar />
          <main className="flex-1 lg:ml-56 pb-20 lg:pb-0">
            <div className="mx-auto max-w-6xl px-4 py-6">
              <Outlet />
            </div>
          </main>
          <BottomNav />
        </div>
      ) : (
        <main>
          <Outlet />
        </main>
      )}
    </div>
  );
}
