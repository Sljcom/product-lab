import { Link } from "react-router-dom";
import { NotFound } from "@/components/illustrations/NotFound";
import { Button } from "@/components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <NotFound />
      <div className="flex justify-center mt-4">
        <Link to="/">
          <Button variant="harvest" size="lg">Head back to the farm</Button>
        </Link>
      </div>
    </div>
  );
}
