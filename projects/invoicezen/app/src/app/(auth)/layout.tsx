import Link from "next/link";
import { FileText } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-12">
      <Link
        href="/"
        className="mb-8 flex items-center gap-2 text-2xl font-bold text-primary-700"
      >
        <FileText className="size-7" />
        InvoiceZen
      </Link>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
