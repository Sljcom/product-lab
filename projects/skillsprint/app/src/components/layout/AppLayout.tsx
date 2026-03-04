import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="mx-auto max-w-3xl px-4 pb-24 pt-6 md:pb-8">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
