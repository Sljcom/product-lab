import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { ProtectedRoute } from "@/core/auth/ProtectedRoute";
import { LandingPage } from "@/features/landing/LandingPage";
import { SignUpPage } from "@/features/auth/SignUpPage";
import { SignInPage } from "@/features/auth/SignInPage";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { CreateTripPage } from "@/features/trip/CreateTripPage";
import { TripDetailPage } from "@/features/trip/TripDetailPage";
import { SettingsPage } from "@/features/settings/SettingsPage";
import { DataExportPage } from "@/features/settings/DataExport";
import { DeleteAccountPage } from "@/features/settings/DeleteAccount";
import { PrivacyPolicyPage } from "@/features/settings/PrivacyPolicyPage";
import { TermsPage } from "@/features/settings/TermsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/signup",
    element: <SignUpPage />,
  },
  {
    path: "/signin",
    element: <SignInPage />,
  },
  {
    path: "/privacy",
    element: <AppLayout />,
    children: [{ index: true, element: <PrivacyPolicyPage /> }],
  },
  {
    path: "/terms",
    element: <AppLayout />,
    children: [{ index: true, element: <TermsPage /> }],
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "dashboard", element: <DashboardPage /> },
      { path: "trips/new", element: <CreateTripPage /> },
      { path: "trips/:tripId", element: <TripDetailPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "settings/data", element: <DataExportPage /> },
      { path: "settings/delete", element: <DeleteAccountPage /> },
    ],
  },
]);
