import Link from "next/link";
import ErrorRadar from "@/components/icons/ErrorRadar";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-bg px-4">
      <ErrorRadar variant="404" />
      <div className="mt-6">
        <Link href="/">
          <Button>Go Home</Button>
        </Link>
      </div>
    </div>
  );
}
