import { Link } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/Button";
import { NotFoundIllustration } from "@/components/icons/illustrations/NotFound";
import { PageTransition } from "@/components/layout/PageTransition";

export function NotFoundPage() {
  return (
    <AppLayout>
      <PageTransition>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8 text-center">
          <NotFoundIllustration />
          <div>
            <p className="font-pixel text-2xl text-white mb-2">404</p>
            <p className="font-pixel text-sm text-ash mb-1">PAGE NOT FOUND</p>
            <p className="text-fog text-sm font-sans max-w-xs">
              This page got lost in the pixel void. The character is working on finding it.
            </p>
          </div>
          <Link to="/">
            <Button variant="primary">Go Home</Button>
          </Link>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
