import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="py-20">
      <EmptyState
        variant="not-found"
        title="Page not found"
        description="The page you're looking for doesn't exist or has been moved."
        action={
          <Link href="/">
            <Button>Go Home</Button>
          </Link>
        }
      />
    </div>
  );
}
