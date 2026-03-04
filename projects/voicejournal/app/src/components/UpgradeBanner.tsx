import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import Button from "./ui/Button";

interface UpgradeBannerProps {
  message?: string;
}

function UpgradeBanner({
  message = "Unlock unlimited entries, AI mood insights, and more",
}: UpgradeBannerProps) {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
      <div className="flex items-start gap-3">
        <Sparkles className="mt-0.5 size-5 shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-medium">{message}</p>
          <div className="mt-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate("/upgrade")}
            >
              Upgrade to Premium — $3.99/mo
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UpgradeBanner;
