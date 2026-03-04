import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

interface ProBadgeProps {
  message?: string;
}

function ProBadge({ message = "Unlock with Pro" }: ProBadgeProps) {
  return (
    <Link
      to="/upgrade"
      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 text-xs font-semibold text-white shadow-sm hover:shadow-md transition-shadow"
    >
      <Sparkles className="size-3" />
      {message}
    </Link>
  );
}

export default ProBadge;
