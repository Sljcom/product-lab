import Link from "next/link";
import NotFoundIllustration from "@/components/illustrations/NotFound";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-snow flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <NotFoundIllustration className="w-48 h-auto mx-auto mb-8" />
        <h1 className="font-serif text-2xl text-ink mb-2">Page not found</h1>
        <p className="text-sm text-slate mb-6">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/">
          <Button>Go to homepage</Button>
        </Link>
      </div>
    </div>
  );
}
