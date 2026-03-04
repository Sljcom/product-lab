import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DevToolsPanel } from './components/DevToolsPanel';
import { AuthProvider } from "@/core/auth/AuthProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { router } from "./router";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
        <CookieConsent />
        <DevToolsPanel />
      </AuthProvider>
    </QueryClientProvider>
  );
}
