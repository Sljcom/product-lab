import { Suspense } from "react";

export default function WordSearchLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-brand-ivory" />}>
      {children}
    </Suspense>
  );
}
