import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { ROUTES } from "@/lib/constants";
import { Spinner } from "@/components/ui/spinner";

function CallbackPage() {
  const navigate = useNavigate();

  useEffect(() => {
    async function handleCallback() {
      const { error } = await supabase.auth.getSession();

      if (error) {
        navigate(ROUTES.login);
      } else {
        navigate(ROUTES.dashboard);
      }
    }

    void handleCallback();
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Spinner size="lg" />
        <p className="text-sm text-surface-500">Signing you in...</p>
      </div>
    </div>
  );
}

export default CallbackPage;
