import Link from "next/link";
import { NotFoundIllustration } from "@/components/illustrations/NotFoundIllustration";
import { Button } from "@/components/ui/Button";
import { Navbar } from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <NotFoundIllustration className="mb-8 w-48" />
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-2 max-w-md text-slate-500 dark:text-slate-400">
          This changelog doesn&apos;t exist. It might have been removed or the URL
          is wrong.
        </p>
        <Link href="/" className="mt-6">
          <Button>Go home</Button>
        </Link>
      </div>
    </>
  );
}
