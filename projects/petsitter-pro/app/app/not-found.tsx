import NotFoundIllustration from "@/components/illustrations/NotFound";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-warm-100 flex flex-col items-center justify-center px-4 text-center">
      <div className="mb-6">
        <NotFoundIllustration />
      </div>
      <h1 className="text-3xl font-bold text-warm-900 mb-2">Page not found</h1>
      <p className="text-warm-600 mb-8 max-w-xs">Looks like this page wandered off. Let&apos;s get you back on track.</p>
      <Link href="/" className="inline-flex items-center gap-2 bg-teal text-white font-semibold px-6 py-3 rounded-xl hover:bg-teal-dark transition-colors">
        Go home
      </Link>
    </div>
  );
}
