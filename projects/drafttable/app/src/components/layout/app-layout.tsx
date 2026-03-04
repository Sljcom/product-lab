import { Outlet } from "react-router-dom";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { ToastContainer } from "@/components/ui/toast";
import { CookieConsent } from "@/components/gdpr/cookie-consent";

function AppLayout() {
  return (
    <div className="min-h-screen bg-surface-50">
      {/* Sidebar — fixed on desktop, slide-over on mobile */}
      <Sidebar />

      {/* Main wrapper offset by sidebar width on desktop */}
      <div className="flex flex-col lg:pl-64">
        <Header />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
      <CookieConsent />
    </div>
  );
}

export { AppLayout };
