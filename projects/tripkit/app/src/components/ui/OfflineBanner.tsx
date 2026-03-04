import { WifiOff } from "lucide-react";
import { useOnline } from "@/core/hooks/useOnline";

export function OfflineBanner() {
  const isOnline = useOnline();

  if (isOnline) return null;

  return (
    <div className="flex items-center justify-center gap-2 bg-yellow-50 px-4 py-2 text-sm text-yellow-800">
      <WifiOff className="h-4 w-4" />
      <span>You're offline. Changes will sync when you reconnect.</span>
    </div>
  );
}
