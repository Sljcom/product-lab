import { Outlet } from "react-router-dom";
import { APP_NAME } from "@/lib/constants";

function PortalLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-6">
          <span className="text-sm text-gray-500">Powered by {APP_NAME}</span>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default PortalLayout;
