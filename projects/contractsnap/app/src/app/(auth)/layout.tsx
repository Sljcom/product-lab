import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block">
              <h1 className="text-2xl font-bold">
                <span className="text-slate-900">Contract</span>
                <span className="text-teal-600">Snap</span>
              </h1>
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
