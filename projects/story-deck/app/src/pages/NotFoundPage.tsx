import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import NotFound from "@/components/illustrations/NotFound";

function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <NotFound />
      <h1
        className="mt-6 text-3xl font-bold text-inkwell"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        You&apos;ve wandered off the story path
      </h1>
      <p className="mt-3 text-sepia font-sans max-w-sm">
        This page doesn&apos;t exist. The story continues elsewhere.
      </p>
      <div className="mt-8 flex gap-3">
        <Link to="/">
          <Button variant="primary" size="md">
            Back to home
          </Button>
        </Link>
        <Link to="/stories">
          <Button variant="secondary" size="md">
            My stories
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
