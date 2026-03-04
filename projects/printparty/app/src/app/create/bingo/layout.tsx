import { Suspense } from "react";

export default function BingoLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-brand-ivory" />}>
      {children}
    </Suspense>
  );
}
