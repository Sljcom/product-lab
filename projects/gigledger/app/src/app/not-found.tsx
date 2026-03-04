import Link from "next/link";
import { NotFound } from "@/components/illustrations/NotFound";
import { Button } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <NotFound className="w-64 h-48 mb-6" />
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Page not found</h1>
      <p className="text-gray-500 mb-6 max-w-xs">
        This page doesn&apos;t exist. Maybe you followed an old link or mistyped the URL.
      </p>
      <Link href="/dashboard">
        <Button variant="primary">Go to dashboard</Button>
      </Link>
    </div>
  );
}
