"use client";

import { Navbar } from "@/components/layout/navbar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { AuthGuard } from "@/features/auth/auth-guard";
import type { ReactNode } from "react";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-20 pt-6 sm:pb-8">
          {children}
        </main>
        <BottomNav />
      </div>
    </AuthGuard>
  );
}
