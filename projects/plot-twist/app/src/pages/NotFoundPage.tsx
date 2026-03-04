import { Link } from "react-router-dom";
import NavBar from "@/components/NavBar";
import NotFound from "@/components/illustrations/NotFound";
import Button from "@/components/Button";

function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-16">
        <NotFound className="w-48 h-48" />
        <h1 className="font-heading text-3xl font-bold">Plot Not Found</h1>
        <p className="text-lavender text-center max-w-sm">
          This story doesn't exist yet. Maybe you should write it?
        </p>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </main>
    </div>
  );
}

export default NotFoundPage;
