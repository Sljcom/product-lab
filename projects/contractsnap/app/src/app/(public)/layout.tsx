import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <Link href="/">
              <span className="text-lg font-bold">
                <span className="text-slate-900">Contract</span>
                <span className="text-teal-600">Snap</span>
              </span>
            </Link>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Secure Document
            </div>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
