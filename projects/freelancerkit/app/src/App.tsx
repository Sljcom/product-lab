import { BrowserRouter, Routes, Route } from "react-router-dom";
import Providers from "@/components/Providers";
import { DevToolsPanel } from './components/DevToolsPanel';
import AppLayout from "@/components/layout/AppLayout";
import PortalLayout from "@/components/layout/PortalLayout";
import AuthGuard from "@/features/auth/AuthGuard";
import CookieConsent from "@/components/CookieConsent";

import LandingPage from "@/pages/LandingPage";
import AuthPage from "@/pages/AuthPage";
import DashboardPage from "@/pages/DashboardPage";
import ClientsPage from "@/pages/ClientsPage";
import ClientDetailPage from "@/pages/ClientDetailPage";
import DocumentsPage from "@/pages/DocumentsPage";
import DocumentEditorPage from "@/pages/DocumentEditorPage";
import InvoicesPage from "@/pages/InvoicesPage";
import InvoiceEditorPage from "@/pages/InvoiceEditorPage";
import ProjectBoardPage from "@/pages/ProjectBoardPage";
import PortalPage from "@/pages/PortalPage";
import SettingsPage from "@/pages/SettingsPage";
import PrivacyPage from "@/pages/PrivacyPage";
import TermsPage from "@/pages/TermsPage";
import NotFoundPage from "@/pages/NotFoundPage";

function App() {
  return (
    <Providers>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Client Portal (public, token-based) */}
          <Route
            path="/portal/:clientId/:token"
            element={<PortalLayout />}
          >
            <Route index element={<PortalPage />} />
          </Route>

          {/* Authenticated routes */}
          <Route element={<AuthGuard />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/clients" element={<ClientsPage />} />
              <Route path="/clients/:id" element={<ClientDetailPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/documents/new" element={<DocumentEditorPage />} />
              <Route
                path="/documents/:id"
                element={<DocumentEditorPage />}
              />
              <Route path="/invoices" element={<InvoicesPage />} />
              <Route path="/invoices/new" element={<InvoiceEditorPage />} />
              <Route path="/invoices/:id" element={<InvoiceEditorPage />} />
              <Route path="/projects/:id" element={<ProjectBoardPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <CookieConsent />
        <DevToolsPanel />
      </BrowserRouter>
    </Providers>
  );
}

export default App;
