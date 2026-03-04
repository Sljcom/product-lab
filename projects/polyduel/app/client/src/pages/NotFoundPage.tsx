import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-60px)] px-4 text-center">
      <h1 className="text-6xl font-black text-accent mb-4">404</h1>
      <p className="text-xl text-text-secondary mb-8">
        This page doesn&apos;t exist. Maybe it was cleared?
      </p>
      <Button onClick={() => navigate("/")}>Back to Home</Button>
    </div>
  );
}
